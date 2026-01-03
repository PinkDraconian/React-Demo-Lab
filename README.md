# React Security Lab (training)

## Setup
cp .env.example .env
docker compose up --build

Open: http://localhost:3000

## 1) XSS via javascript: URI (context matters)
Visit:
http://localhost:3000/link-xss?to=javascript:alert(document.domain)

## 2) XSS via dangerouslySetInnerHTML
Visit:
http://localhost:3000/html-xss?md=%3Cimg%20src%3Dx%20onerror%3Dalert(document.domain)%3E

## 3) Import graph leakage
Build already runs in Docker build step, but locally you can:
npm i
npm run build

Then search bundles:
grep -R "lab_secret" .next/static/chunks || true

## 4) “React2Shell-like” simulation
This is NOT the real CVE exploit.
It demonstrates the class of mistake: trusting network-supplied structured instructions.

Try:
curl -s -X POST http://localhost:3000/api/rsc-sim \
  -H "content-type: application/json" \
  -d '{"action":"readFile","path":"/etc/hostname"}'

curl -s -X POST http://localhost:3000/api/rsc-sim \
  -H "content-type: application/json" \
  -d '{"action":"env","name":"INTERNAL_SIGNING_KEY"}'
