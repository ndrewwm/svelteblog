export function load() {
	let posts = import.meta.glob(['#lib/posts/**/*.md', '#routes/blog/post/**/*.md'], {
		query: '?metadata',
		import: 'metadata',
		eager: true
	});
	
	posts = Object.entries(posts).map(([path, metadata]) => ({
		slug: path.replace('/+page.md', '').split('/').at(-1),
		...metadata,
	}));

	return { posts };
}
