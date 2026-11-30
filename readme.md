Default (iNews, production, Desktop Chrome, @smoke):
docker compose run --rm qa

Portal lain di staging khusus Android:
docker compose run --rm -e PORTAL=Sindonews -e ENV=staging -e PROJECT="SindoNews Android" qa

Semua device (Desktop Chrome, Android, iPhone) sekaligus pada satu portal:
docker compose run --rm -e TAG=@smoke -e PORTAL=iNews -e ENV=production -e PROJECT="iNews.*" qa