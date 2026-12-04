<?php
// Serves the styled Not Found page (404.html) with a real 404 status.
// GoDaddy ignores "ErrorDocument 404 /404.html", so the server .htaccess sends
// unknown URLs here instead:  RewriteRule ^ /404.php [L]
http_response_code(404);
header('Content-Type: text/html; charset=utf-8');
readfile(__DIR__ . '/404.html');
