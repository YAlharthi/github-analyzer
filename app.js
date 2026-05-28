document.getElementById('search-btn').addEventListener('click', async function() {
    const username = document.getElementById('username').value

    try {
        const response = await fetch(`https://api.github.com/users/${username}`)
        if (response.status === 404) {
    alert('User not found')
    return
}
        const data = await response.json()
        console.log(data)
        document.getElementById('avatar').src = data.avatar_url
document.getElementById('name').textContent = data.name || data.login
document.getElementById('bio').textContent = data.bio || 'No bio available'
document.getElementById('followers').textContent = data.followers
document.getElementById('repos').textContent = data.public_repos
const profile = document.getElementById('profile')
profile.classList.remove('hidden')
profile.classList.add('flex')
const repoResponse = await fetch(`https://api.github.com/users/${username}/repos?sort=stars&per_page=5`)
const repos = await repoResponse.json()

const repoList = document.getElementById('repo-list')
repoList.innerHTML = ''

repos.forEach(repo => {
    const li = document.createElement('li')
    li.textContent = `${repo.name} - ⭐ ${repo.stargazers_count}`
    repoList.appendChild(li)
})
    } catch (error) {
        console.log('Error:', error)
    }
})