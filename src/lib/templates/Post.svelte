<script>
  let { title, date, description, updated, preview, embed_skeet, tags = [], children } = $props();
</script>

<svelte:head>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.12.0/dist/katex.min.css" integrity="sha384-AfEj0r4/OFrOo5t7NnNe46zW/tFgW6x/bCJG8FqQCEo3+Aro6EYUG4+cU+KJWu/X" crossorigin="anonymous">
  <title>ndrewwm | {title}</title>

  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta property="og:type" content="article" />
  <meta property="og:title" content={title} />
  <meta name="description" content={description} />
  <meta name="og:description" content={description} />

  {#if preview}
    <meta property="og:image" content={preview} />
    <meta name="twitter:image" content={preview} />
  {/if}

  {#if embed_skeet}
      <script async src="https://embed.bsky.app/static/embed.js" charset="utf-8"></script>
  {/if}
</svelte:head>


<header>
  <h1><a href="/">andrew w. moore</a> | <a href="/blog">blog</a></h1>
  <h2 id="title">{title}</h2>
</header>

<article>
  {@render children()}
</article>

<footer>
  <p>
    <strong>{date}</strong> 
    {#if updated}
      <strong>(Updated: {updated})</strong>
    {/if}
    <a href="/about">andrew moore</a>
  </p>
  <p><a href="https://bsky.app/profile/ndrewwm.com">@ndrewwm.com on bluesky</a>, <a href="https://github.com/ndrewwm">@ndrewwm on GitHub</a></p>
</footer>

<style>
  a {
    text-decoration: none;
  }
  a:hover {
    text-decoration: underline;
  }
  header, footer {
    font-family: "Micro 5";
  }
  footer {
    font-size: larger;
    margin-bottom: 2vh;
  }
  h1 {
    font-size: 2.5rem;
  }
  h2 {
    font-size: 1.3rem;
  }
  #title {
    font-size: 2.5rem;
  }
</style>
