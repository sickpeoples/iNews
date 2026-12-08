Jalankan via Docker
# Default (iNews, production, Desktop Chrome, @smoke):
docker compose run --rm qa

# Portal lain di staging khusus Android:
docker compose run --rm -e PORTAL=Sindonews -e ENV=staging -e PROJECT="SindoNews Android" qa

# Semua device (Desktop Chrome, Android, iPhone) sekaligus pada satu portal:
docker compose run --rm -e TAG=@smoke -e PORTAL=iNews -e ENV=production -e PROJECT="iNews.*" qa


Jalankan via Bash (Git Bash / Linux / macOS)
Bash
# Default (iNews, production, Desktop Chrome, @smoke)
npx playwright test --project="iNews Desktop" --grep="@smoke" --workers=1

# Portal lain di staging khusus device tertentu (contoh: SindoNews Desktop)
ENV=staging npx playwright test --project="SindoNews Desktop" --grep="@smoke"

# Khusus mobile Android di staging (contoh: iNews Android)
ENV=staging npx playwright test --project="iNews Android" --grep="@smoke"

# Semua device (Desktop Chrome, Android, iPhone) sekaligus pada satu portal
ENV=production npx playwright test --project="iNews.*" --grep="@smoke"

# Semua portal dan semua device sekaligus
ENV=production npx playwright test --grep="@smoke"


Jalankan via CMD (Windows Command Prompt)
# Default (iNews, production, Desktop Chrome, @smoke)
npx playwright test --project="iNews Desktop" --grep="@smoke" --workers=1

# Portal lain di staging khusus device tertentu (contoh: SindoNews Desktop)
set "ENV=staging" && npx playwright test --project="SindoNews Desktop" --grep="@smoke"

# Khusus mobile Android di staging (contoh: iNews Android)
set "ENV=staging" && npx playwright test --project="iNews Android" --grep="@smoke"

# Semua device (Desktop Chrome, Android, iPhone) sekaligus pada satu portal
set "ENV=production" && npx playwright test --project="iNews.*" --grep="@smoke"

# Semua portal dan semua device sekaligus
set "ENV=production" && npx playwright test --grep="@smoke"