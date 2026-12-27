const http = require('http');
const dep = require('yb-a329-dep');
http.createServer((q, s) => s.end('<h1>yb-a329 web, pull request branch ' + dep.hello() + '</h1>')).listen(process.env.PORT || 3000, '0.0.0.0', () => console.log('ready'));
