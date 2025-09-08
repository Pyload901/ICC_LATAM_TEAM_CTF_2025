FROM node:current-alpine

# Install runtime packages
RUN apk --no-cache add supervisor

# Setup app directory
WORKDIR /app

# Add application
COPY challenge .

# Install node-js dependencies: add build deps for native modules, run yarn, then remove build deps
RUN apk add --no-cache --virtual .build-deps build-base python3 linux-headers \
    && yarn install \
    && apk del .build-deps

# Copy flag
COPY flag /flag

# Expose the port node-js is reachable on
EXPOSE 1337

# Setup supervisor
COPY config/supervisord.conf /etc/supervisord.conf

# Run supervisord
CMD ["/usr/bin/supervisord", "-c", "/etc/supervisord.conf"]
