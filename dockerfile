FROM eclipse-temurin:21-jre-noble AS jre
FROM mcr.microsoft.com/playwright:v1.64.0-noble

WORKDIR /app

ENV PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1
ENV JAVA_HOME=/opt/java/openjdk
ENV PATH="${JAVA_HOME}/bin:${PATH}"

# Install Java (JRE headless) untuk Allure Report
COPY --from=jre /opt/java/openjdk /opt/java/openjdk
    
# Install dependency project ke dalam image
COPY package.json package-lock.json ./
RUN npm ci

# Salin source code automation
COPY . .

# Perintah default ketika container dijalankan
CMD ["sh", "/app/run-qa.sh"]