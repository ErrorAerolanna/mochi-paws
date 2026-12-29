set -e
node_modules/.bin/esbuild main.js --bundle --minify --outfile=client/app.js
node cache.mjs
mkdir -p dist/server dist/client
cp client/* dist/client/
node_modules/.bin/esbuild server.js --bundle --format=esm --outfile=dist/server/index.js --define:HOME="$(node -p "JSON.stringify(require('fs').readFileSync('client/index.html','utf8'))")"
