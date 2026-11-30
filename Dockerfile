FROM registry.noctuai.com/nct/nct-nginx-bullseye:1.0.1
LABEL org.opencontainers.image.licenses="AGPL-3.0-only"

COPY build /var/www/html
EXPOSE 80

STOPSIGNAL SIGQUIT

CMD /bin/bash -c 'sed -i -e "s/DEMO_MODE_PLACEHOLDER/'$DEMO_MODE'/g" /var/www/html/envConfig.js' \ 
 && nginx -g 'daemon off;'
