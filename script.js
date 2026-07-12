async function getProfile() {

    const username = document.getElementById("username").value;

    if(username==""){
        alert("Enter a username");
        return;
    }

    const response = await fetch(
        `https://api.github.com/users/${username}`
    );

    const data = await response.json();

    const profile = document.getElementById("profile");

    if(data.message=="Not Found"){
        profile.innerHTML="<h3>User Not Found</h3>";
        return;
    }

    profile.innerHTML=`
        <img src="${data.avatar_url}">
        <h2>${data.name || data.login}</h2>

        <p>${data.bio || "No Bio Available"}</p>

        <p>Followers : ${data.followers}</p>

        <p>Following : ${data.following}</p>

        <p>Public Repositories : ${data.public_repos}</p>

        <a href="${data.html_url}" target="_blank">
            Visit Profile
        </a>
    `;
}
