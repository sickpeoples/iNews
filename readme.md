Default (iNews, production, Desktop Chrome, @smoke):

Bash
docker compose run --rm qa

Portal lain di staging khusus Android:

Bash
docker compose run --rm -e PORTAL=Sindonews -e ENV=staging -e PROJECT=Android qa

Semua device (Desktop Chrome, Android, iPhone) sekaligus pada satu portal:

Bash
docker compose run --rm -e TAG=@smoke -e PORTAL=iNews -e ENV=production -e PROJECT="iNews Android" qa