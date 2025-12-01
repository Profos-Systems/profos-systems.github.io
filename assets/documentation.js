const documentationContent = {
    doc1: `<h2 class="secondary_title">Profos Systems Linux 1.0 (Odin) Physical Install BIOS</h2>
           <p class="secondary_title">Preface:</p>
            <blockquote><p>Welcome to Profos Systems Linux Odin. This is the very first version of Profos Systems Linux. As mentioned in the systems section this is a fully independent linux distribution. This means all packages that you would like to install will need to be installed from source. This distribution is not meant for beginners! This is for intermediate to advanced linux users. This document has been created to walk users through installing the operating system. These instructions should work on all versions of Profos Systems Linux Odin (1.x). Keep in mind that installing a fresh operating system on a computer can render all previous data on the disk to be useless if you do not understand how your disk is partitioned. Please keep this in mind and back up any needed data on an external medium! Another reminder this version of Profos Systems Linux is BIOS only.</p></blockquote>
            <p class="secondary_title">Downloading and Creating a Live Linux Media:</p>
            <blockquote><p>For this step you are free to use whichever live linux media you prefer. In this demonstration I will be using Ubuntu live server 22.04 but any OS will work. You will need to burn this image to a CD/DVD or USB using a tool such as RUFUS to complete this task.</p></blockquote>
            <p class="secondary_title">Downloading Profos Systems Linux Odin:</p>
            <blockquote><p>Downloading Profos Systems Linux is very straightforward. If you navigate to the downloads tab of this site you will be taken to the organizations downloads page. You can also <a href ="https://sourceforge.net/projects/profos-systems-linux/files/OS-Releases/Profos-Linux%201.0/PROFOS-SYSTEMS-LINUX-1.0.tar.xz/download" target="_blank">click here</a> to download the OS from this page. This download will be a tar.xz file, do not extract the contents of this file. They will be extracted later on in the build process. Just put the file on a thumb drive seperate from the live CD media.</p></blockquote>
            <blockquote><p>The file size for this file is 2.9 GB<br><br>The md5 checksum for this OS is: E60CCC37FF437B376C0B8455716CB73A<br><br>The sha256 checksum for this OS is: A735192A42D8F0BEEDBEF554DE3FF4576B078EF9FC2AA9782820CA504BD78844</p></blockquote>
            <p class="secondary_title">Beginning the Install:</p>
            <p class="warning_label">WARNING!!! This is the last warning about data loss. Beyond this point any data left on your building computer drive will be lost!</p>
            <blockquote><p>Now with all installation mediums created we are prepared to begin the installation of Profos Systems Linux Odin. Keep in mind some commands in these instructions may have different outcomes depending on your operating environment. This is why it is important to have experience with the Linux kernel and Unix systems before attempting this installation. For example when finding which disks are available, the command of lsblk could return the result of /dev/sda, /dev/sda1, /dev/sda2, however, some other system could return /dev/nvme0n1, /dev/nvme0n1p1, /dev/nvme0n1p2. These are different types of mediums and these differences will be very common. On a side note this operating system was tested with a SATA drive not an NVME so the instructions will be written using the /dev/sdxx disk naming convention. Also this system may not be compatible with NVME although a change to how the kernel is compiled could fix this issue if that is something you would like.</p></blockquote>
            <p class="secondary_title">Booting in to the Live System:</p>
            <blockquote><p>Insert your live linux CD/DVD or USB media into your computer and boot into the live linux environment. Make sure that your are root in the live system and insert the media with Profos Systems Linux Odin. Use the lsblk command to find which disk Profos Systems Linux Odin is on and mount this disk somewhere on the file systems. For this demonstration the disk will be mounted at /mnt.</p></blockquote>
            <p class="secondary_title">Copying Files Over:</p>
            <blockquote><p>Now that the disk is mounted, copy the Profos tar.xz file to the primary file system. In this demonstration the file will be copied to /home/Profos/. Once the file is copied we will format the drive that is going to be used to install Profos Systems Linux Odin on to.</p></blockquote>
            <p class="secondary_title">Formatting the OS Drive:</p>
            <blockquote><p>For the sake of simplicity this OS will be installed on two partitions. Begin by ensuring that the drive is unmounted. You will also need to run lsblk to find what the drive name is for the next steps. In this demonstration the drive will be the sdbx drive. To begin, use the command “fdisk /dev/sdb”. This will open the fdisk partitioning menu. Begin by entering “d” until all the partitions have been deleted. Create a new DOS partition table by entering “o”. Then enter “n” to add the first partition which will be the boot partition. Use the default number and first sector, set the last sector at 206,848. This will create a 100Mb partition. Enter “n” again and use all default values to complete the other partition. Make sure to enter “w” to write these changes and exit fdisk. Use lsblk to ensure the partitions have been set correctly. Now use the mkfs command to format these new partitions. The boot partition will use the command “mkfs -t ext2 /dev/sdb1”. The other partition which is the root partition will use the command “mkfs -t ext4 /dev/sdb2”.</p></blockquote>
            <p class="secondary_title">Installing the Operating System:</p>
            <blockquote><p>Now the files for the operating system will need to be extracted and copied. Start by remounting the disk. Use the command “mount /dev/sdb2 /mnt”. Then use the command “mkdir -m=755 boot” to create the boot partition and use the command “mount /dev/sdb1 /mnt/boot”. Now it is time to copy the files over. Now change directory into the /mnt directory. Run the command “tar -xpf /home/Profos/PROFOS-SYSTEMS-LINUX-1.0.tar.xz”. This will make sure all permissions are preserved and the OS is installed correctly.</p></blockquote>
            <p class="secondary_title">Checking All Configuration Files:</p>
            <blockquote><p>Now the installation process is complete, you will need to check your /boot/grub/grub.cfg file to ensure that it is correct for your system. You will also need to ensure that the /etc/fstab file is correct for your system. Without these corrections your system will not be able to boot.</p></blockquote>
            <p class="secondary_title">Logging In:</p>
            <blockquote><p>By default the user account is test with a password of test you can of course change this account by using the useradd  or adduser command.</p></blockquote>
            <p class="secondary_title">Closing:</p>
            <blockquote><p>In closing, hopefully your Profos Systems Linux Odin experience is good. If you have any issues or suggestions please let me know in my sourceforge page for this operating system.</p></blockquote>`,
            doc2:`<h2 class="secondary_title">Profos Systems Linux 1.1 (Odin) Physical Install UEFI</h2>
            <p class="secondary_title">Coming Soon</p>`,
            doc3:`<h2 class="secondary_title">Profos Systems Linux 1.0 (Odin) Install Docker Container</h2>
            <p class="secondary_title">Preface:</p>
            <blockquote><p>Welcome to Profos Systems Linux Odin. This is the very first version of Profos Systems Linux. As mentioned in the systems section this is a fully independent linux distribution. This means all packages that you would like to install will need to be installed from source. This distribution is not meant for beginners! This is for intermediate to advanced linux users. This document has been created to walk users through installing the operating system. These instructions have been written for the Docker container version of this operating system. The Docker container should work on all linux based host systems with Docker installed.</p></blockquote>
            <p class="secondary_title">Pulling the Docker Container:</p>
            <blockquote><p></p>To pull the docker container you will use the command “docker pull xvwall/profos-linux:latest” this will pull down the latest docker image of Profos Systems Linux.</blockquote>
            <p class="secondary_title">Running the Docker Container:</p>
            <blockquote><p>To run the docker container use the command “docker run -d -t xvwall/profos-linux:latest”</p></blockquote>
            <p class="secondary_title">Open A Shell:</p>
            <blockquote><p>Finally to open an interactive shell in the OS you will use the command “docker exec -it [container ID] bash” this will open an interactive shell and automatically log in as root. This shell can be used to develop tools in the Profos Linux System without concern for your host OS.</p></blockquote>`
};

function showDocumentation(docId) {
    const cardContainer = document.querySelector('.card-container');
    const documentationDiv = document.getElementById('documentation');
    
    cardContainer.classList.remove('visible');
    setTimeout(() => {
        cardContainer.style.display = 'none';
        documentationDiv.innerHTML = documentationContent[docId];
        documentationDiv.style.display = 'block';
        documentationDiv.classList.add('visible');
    }, 500);
}

function showCardMenu() {
    const cardContainer = document.querySelector('.card-container');
    const documentationDiv = document.getElementById('documentation');

    documentationDiv.classList.remove('visible');
    setTimeout(() => {
        documentationDiv.style.display = 'none';
        cardContainer.style.display = 'grid';
        cardContainer.classList.add('visible');
    }, 500);
}
