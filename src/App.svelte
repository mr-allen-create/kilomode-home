<script>
  let { data } = $props();
</script>

<svelte:head>
  <title>Kilomode</title>
</svelte:head>

<nav>
  <ul>
    <li><a href="https://github.io">Home</a></li>
    <li><a href="https://github.io">Editor</a></li>
  </ul>
</nav>

<div class="card">
  <h4>
    {data.userStats.username} has reached 
    <span class="value">{data.userStats.milestone}</span> on the platform!
  </h4>
</div>

<style>
  nav ul {
    list-style: none;
    display: flex;
    gap: 1rem;
    padding: 0;
  }

  .card {
    border: 1px solid #ccc;
    border-radius: 8px;
    padding: 1rem;
    margin-top: 1rem;
    max-width: 400px;
  }

  .value {
    font-weight: bold;
    color: #ff3e00;
  }
</style>
