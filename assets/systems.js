const systemsContent = {
    doc1: `<h2 class="secondary_title">Profos Systems Linux 1.0 (Odin) BIOS</h2>
            <p>Profos Systems Linux version 1.0 (also known as Profos Systems Linux Odin BIOS) is my first attempt at a fully independant Linux distribution. This operating system is running Linux kernel 6.4.14. It is also terminal only so there are no graphics. All the packages used in this operating system are compiled from source making it fully independant. Keep in mind this system is only tested on amd64 platforms and the kernel was only compiled to support amd64. This operating system is in constant development so check the downloads tab for updates on the OS. This system is meant for Intermediate to Expert linux users due to the complicated setup. There is not currently an installer for the OS so there is some assembly required. Installation instruction can be found under the documentation tab.</p>`,
            doc2:`<h2 class="secondary_title">Profos Systems Linux 1.1 (Odin) UEFI</h2>
            <p>Profos Systems Linux version 1.1 (also known as Profos Systems Linux Odin UEFI) is my first attempt at a fully independant Linux distribution. This operating system is running Linux kernel 6.4.14. This version os the OS has been created with UEFI support so it will work on most modern computers. It is also terminal only so there are no graphics. All the packages used in this operating system are compiled from source making it fully independant. Keep in mind this system is only tested on amd64 platforms and the kernel was only compiled to support amd64. This operating system is in constant development so check the downloads tab for updates on the OS. This system is meant for Intermediate to Expert linux users due to the complicated setup. There is not currently an installer for the OS so there is some assembly required. Installation instruction can be found under the documentation tab.</p>`,
            doc3:`<h2 class="secondary_title">Profos Systems Linux 1.0 (Odin) Docker Container</h2>
            <p>The Profos Systems Docker Container was created to give the Profos Operating system a more portable functionality. This container can be used for many different purposes. If you would like to just try it out without permanently intalling the OS on a computer you can use docker. You can also use it to attempt to develop using the operating system and make it better. You can even use it as a base for you own operating system.</p>`,
            doc4:`<h2 class="secondary_title">Networking Projects</h2>
            <p>This page will shortly contain projects that I have completed in networking including running-configs and diagrams.</p>`
};

function showSystems(docId) {
    const cardContainer = document.querySelector('.card-container');
    const systemsDiv = document.getElementById('systems');
    
    cardContainer.classList.remove('visible');
    setTimeout(() => {
        cardContainer.style.display = 'none';
        systemsDiv.innerHTML = systemsContent[docId];
        systemsDiv.style.display = 'block';
        systemsDiv.classList.add('visible');
    }, 500);
}

function showCardMenu() {
    const cardContainer = document.querySelector('.card-container');
    const systemsDiv = document.getElementById('systems');

    systemsDiv.classList.remove('visible');
    setTimeout(() => {
        systemsDiv.style.display = 'none';
        cardContainer.style.display = 'grid';
        cardContainer.classList.add('visible');
    }, 500);
}
