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

  try {
    var data = JSON.parse(event.body);
    var text = [
      'New MBBS Inquiry — Career MBBS Abroad',
      '',
      'Name: ' + (data.name || '-'),
      'Phone: ' + (data.phone || '-'),
      'Email: ' + (data.email || '-'),
      'NEET Score: ' + (data.neet || '-'),
      'Country: ' + (data.country || '-'),
      'Message: ' + (data.message || '-'),
      '',
      'From: careermbbsabroad.com'
    ].join('\n');

    var whatsappSent = 0;
    var targets = [
      { phone: '919220876980', key: process.env.CALLMEBOT_KEY_1 },
      { phone: '919220877420', key: process.env.CALLMEBOT_KEY_2 }
    ];

    for (var i = 0; i < targets.length; i++) {
      var t = targets[i];
      if (!t.key) continue;
      try {
        var url = 'https://api.callmebot.com/whatsapp.php?phone=' + t.phone +
          '&text=' + encodeURIComponent(text) + '&apikey=' + t.key;
        var res = await fetch(url);
        if (res.ok) whatsappSent++;
      } catch (_) {}
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ ok: true, whatsappSent: whatsappSent })
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Notification failed' })
    };
  }
};
