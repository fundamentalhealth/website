#!/bin/sh

# Replace the vars.json file with the one created during the build process
# cp /vars.json /var/www/html/data/vars.json

# Start nginx
nginx -g "daemon off;"