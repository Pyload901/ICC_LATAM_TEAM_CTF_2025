#!/bin/bash
docker build -t web_predictable .
docker run -p 1337:1337 --name=web_predictable --rm web_predictable
