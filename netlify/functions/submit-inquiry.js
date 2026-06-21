var https = require('https');

function postJson(url, payload) {
  return new Promise(function (resolve) {
    var body = JSON.stringify(payload);
    var parsed = new URL(url);
    var req = https.request({
      hostname: parsed.hostname,
      path: parsed.pathname + parsed.search,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Content-Length': Buffer.byteLength(body)
      }
    }, function (res) {
      var chunks = '';
      res.on('data', function (c) { chunks += c; });
      res.on('end', function () {
        resolve({ ok: res.statusCode >= 200 && res.statusCode < 300, body: chunks });
      });
    });
    req.on('error', function () { resolve({ ok: false }); });
    req.write(body);
    req.end();
  });
}

function postNtfy(topic, title, text) {
  return new Promise(function (resolve) {
    var req = https.request({
      hostname: 'ntfy.sh',
      path: '/' + topic,
      method: 'POST',
      headers: {
        'Title': title,
        'Priority': 'high',
        'Tags': 'bell,phone',
        'Content-Length': Buffer.byteLength(text)
      }
    }, function (res) {
      resolve(res.statusCode >= 200 && res.statusCode < 300);
    });
    req.on('error', function () { resolve(false); });
    req.write(text);
    req.end();
  });
}

function getWhatsApp(url) {
  return new Promise(function (resolve) {
    var parsed = new URL(url);
    https.get({
      hostname: parsed.hostname,
      path: parsed.pathname + parsed.search
    }, function (res) {
      resolve(res.statusCode >= 200 && res.statusCode < 300);
    }).on('error', function () { resolve(false); });
  });
}

exports.handler = async function (event) {
  var headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  var NOTIFY_EMAIL = 'careermbbsabroad20@gmail.com';
  var NTFY_TOPIC = process.env.NTFY_TOPIC || 'careermbbs-abroad-92cb6a';
  var data = {};

  try {
    data = JSON.parse(event.body);
  } catch (_) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid JSON' }) };
  }

  var title = 'New MBBS Inquiry - ' + (data.name || 'Website');
  var text = [
    'Name: ' + (data.name || '-'),
    'Phone: ' + (data.phone || '-'),
    'Email: ' + (data.email || '-'),
    'NEET: ' + (data.neet || '-'),
    'Country: ' + (data.country || '-'),
    'Message: ' + (data.message || '-'),
    '',
    'Call: +91' + (data.phone || '')
  ].join('\n');

  var results = { email: false, push: false, whatsapp: 0 };

  results.push = await postNtfy(NTFY_TOPIC, title, text);

  var emailRes = await postJson('https://formsubmit.co/ajax/' + NOTIFY_EMAIL, {
    name: data.name,
    phone: data.phone,
    email: data.email || 'not provided',
    neet: data.neet || '-',
    country: data.country || '-',
    message: data.message || '-',
    _subject: title,
    _template: 'table',
    _captcha: 'false'
  });
  try {
    var emailJson = JSON.parse(emailRes.body);
    results.email = emailJson.success !== 'false' && emailJson.success !== false;
  } catch (_) {
    results.email = emailRes.ok;
  }

  var waTargets = [
    { phone: '919220876980', key: process.env.CALLMEBOT_KEY_1 },
    { phone: '919220877420', key: process.env.CALLMEBOT_KEY_2 }
  ];

  for (var i = 0; i < waTargets.length; i++) {
    var t = waTargets[i];
    if (!t.key) continue;
    var waUrl = 'https://api.callmebot.com/whatsapp.php?phone=' + t.phone +
      '&text=' + encodeURIComponent(title + '\n\n' + text) + '&apikey=' + t.key;
    if (await getWhatsApp(waUrl)) results.whatsapp++;
  }

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({ ok: true, results: results })
  };
};
