weft hosts add prod ssh://ops@10.0.4.12
weft cp prod:/var/log/app.log ./app.log
weft -S prod forward -L 8080:127.0.0.1:8080
