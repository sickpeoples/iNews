Default (iNews, production, Desktop Chrome, @smoke):

Bash
docker compose run --rm qa

Portal lain di staging khusus Android:

Bash
docker compose run --rm -e PORTAL=Sindonews -e ENV=staging -e PROJECT=Android qa

Semua device (Desktop Chrome, Android, iPhone) sekaligus pada satu portal:

Bash
docker compose run --rm -e PORTAL=Okezone -e ENV=production -e PROJECT=all -e TAG=@smoke qa