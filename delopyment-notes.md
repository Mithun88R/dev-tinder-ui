signup to aws
create a secret pem key and save it in your pc some folder
create an instance
click on instance and search for

# In SSH client

now go the the folder where pem file saved
in address bar type powershell and open the powershell

type the below commands one by one for giving permission.

# Step 1: Reset permissions

icacls.exe "devTinder-secret.pem" /reset

# Step 2: Remove inherited permissions

icacls.exe "devTinder-secret.pem" /inheritance:r

# Step 3: Give your Windows user read permission

icacls.exe "devTinder-secret.pem" /grant:r "$($env:USERNAME):(R)"

# Step 4: Verify

icacls.exe "devTinder-secret.pem"

# Step 4: Connect to AWS EC2

ssh -i "devTinder-secret.pem" ubuntu@YOUR_EC2_PUBLIC_IP

install node js we use ubundu so we need to use
Expected installation flow

1. Install unzip
2. Install fnm
3. Configure FNM in the current shell
4. Install Node.js 26
5. Verify Node.js and npm

install same version you use in project.

copy the clone projects url from git hub both one by one and type git clone and the copied url

type ls
you can see the folders

# **Front End**

now go to your front end folder and give

# npm i

# npm run build

# sudo apt update ---> it will update the system

# sudo apt install nginx

nginx is a web server it can also act as an load balancer.

# sudo systemctl start nginx

# sudo systemctl enable nginx

now need to copy build files into var/www/html/

# sudo scp -r dist/\* /var/www/html/

sudo to get root level permission
scp for coping
-r Recursive

Enable port 80 in public ip in aws

click in EC2 instance
below click on security tab
where you can find security groups - click on that
in which you can find

# inbound rules

click on Edit inbound rules

Click Add rule

and add 80 in port range and 0.0.0.0/0 in source

**Back End**

for running the back end cd dev-tinder
then type npm start

it will start the server

now we need to install pm2 which is used to run 24/7

# pm2

PM2 is a daemon process manager that will help you manage and keep your application online 24/7

# npm install pm2 -g

then type
pm2 start npm -- start
pm2 logs - for checking the logs

pm2 flush npm -- > name --> this is to clear the logs

pm2 list --> for listing the processer

pm2 stop npm --> for stopping the processor

pm2 delete npm --> for delete the processor

for custom name we need to give

pm2 start npm --name "devtinder-backend" -- start

sudo nano /etc/nginx/sites-available/default

- config nginx - /etc/nginx/sites-available/default
- restart nginx - sudo systemctl restart nginx
- Modify the BASEURL in frontend project to "/api"

nginx config :

server_name 54.252.186.158;

    location /api/ {
        proxy_pass http://localhost:5555/;  # Pass the request to the Node.js app
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

# Adding a Custom Domain name

- Login to GoDaddy and purchase domain name
- sign up cloudflare
- change the nameserver on godaddy and point it to cloudflare
- wait for some time till your name server gets updated.

# Email Sending via SES

- aws ses(Simple Email Service)
- Create a IAM User
- Give Access to AmazonSESFullAccess
- Amazon SES - Create an Identity
- verify your domain name
- verify an email address
- https://docs.aws.amazon.com/sdk-for-javascript/v2/developer-guide/ses-examples-sending-email.html

- https://github.com/awsdocs/aws-doc-sdk-examples/tree/main/javascriptv3/example_code/ses#code-examples
