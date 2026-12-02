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
u can see the folders

now go to your frond end folder and give

# npm i

# npm run build

# sudo apt update ---> it will update the system

# sudo apt install nginx

# sudo systemctl start nginx

# sudo systemctl enable nginx

now need to copy build files into var/www/html/

# sudo scp -r dist/\* /var/www/html/

sudo to get root level permission
scp for coping
-r Recursive
