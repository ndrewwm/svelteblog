<script lang="ts">
  import dayjs from 'dayjs';
  import ReadingHeader from '../ReadingHeader.svelte';

  interface Book {
    title: string,
    author: string,
    slug: string,
    pages: number,
    added: string,
    fiction?: boolean,
    owned?: boolean,
    who?: string,
    on_deck?: number,
  }

  interface Props {
    data: { books: Book[] }
  }

  let { data }: Props = $props();

  let onDeck = $derived(data.books.filter((book) => book.on_deck !== undefined));
  let fullList = $derived(data.books.filter((book) => book.on_deck === undefined));
</script>

<svelte:head>
  <title>ndrewwm | reading</title>
  <meta property="og:type" content="article" />
  <meta property="og:title" content="Andrew Moore | Reading List"/>
  <meta name="description" content="Books on my reading list." />
</svelte:head>

<ReadingHeader />

{#snippet bookList(books: Book[])}
  <table class="list mb-3">
    <thead>
      <tr>
        <th>Title</th>
        <th>Added</th>
        <th>Tags</th>
      </tr>
    </thead>
    <tbody>
      {#each books as book}
        <tr>
          <td class=" pt-2 pb-2">
            <a class="title is-size-6" href="/reading/{book.slug}">{book.title}</a>
            <p class="subtitle is-size-6">
              {book.author}
              {#if book.pages}
                <br>
                {book.pages} pages
              {/if}
            </p>
          </td>
          <td class="dt pt-2 pb-2">
            <p class="subtitle is-size-7">
              {dayjs(book.added).format("YY.MM.DD")}
            </p>
          </td>
          <td>
            {#if book.fiction}
              <div class="tag is-success">fiction</div>
            {/if}
            {#if book.who}
              {#each book.who.split(",") as name}
                <div class="tag m-1 is-danger">{name.toLowerCase()}</div>
              {/each}
            {/if}
            {#if book.owned}
              <div class="tag mt-1 is-success">on-shelf</div>
            {/if}
          </td>
        </tr>
      {/each}
    </tbody>
  </table>
{/snippet}

{#if onDeck.length > 0}
  <p class="block">Here's what I'm planning on reading next:</p>
  {@render bookList(onDeck)}
{/if}

<p class="block">
  Here's a list of {onDeck.length > 0 ? "other" : ""} books I want to read, sorted by the date I added them. 
  Want to visit a <a href="/reading/list/random">random book?</a>
</p>
{@render bookList(fullList)}

<style>
  a {
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }

  .dt {
    font-family: 'Roboto Mono', monospace;
    font-weight: bolder;
    min-width: 90px;
  }

  .list {
    border-color: none;
    border-width: 0px;
  }
</style>
