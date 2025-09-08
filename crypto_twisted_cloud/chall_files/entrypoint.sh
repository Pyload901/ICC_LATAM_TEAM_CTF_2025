#!/bin/sh

# Secure entrypoint
chmod 600 /entrypoint.sh

# Initialize & Start MariaDB
mkdir -p /run/mysqld
chown -R mysql:mysql /run/mysqld
mysql_install_db --user=mysql --ldata=/var/lib/mysql
mysqld --user=mysql --console --skip-name-resolve --skip-networking=0 &

# Wait for mysql to start
while ! mysqladmin ping -h'localhost' --silent; do echo "not up" && sleep .2; done

DBNAME="file_db";

mysql -u root << EOF
CREATE DATABASE $DBNAME;
USE $DBNAME;
CREATE TABLE users(username VARCHAR(255), password VARCHAR(255), email VARCHAR(255));
CREATE TABLE files(file_name VARCHAR(200), owner VARCHAR(255));

CREATE USER 'htbuser'@'%';
GRANT ALL PRIVILEGES ON $DBNAME.* TO 'htbuser'@'%' IDENTIFIED BY 'secure_password';
FLUSH PRIVILEGES;
EOF

/usr/bin/supervisord -c /etc/supervisord.conf