#!/bin/sh

# Replace placeholder in built JS files with actual runtime env
if [ -n "$REACT_APP_BASE_URL" ]; then
  echo "Setting REACT_APP_BASE_URL to $REACT_APP_BASE_URL"
  sed -i "s|%REACT_APP_BASE_URL%|$REACT_APP_BASE_URL|g" /usr/share/nginx/html/static/js/*.js
fi

exec "$@"
