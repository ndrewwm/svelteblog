const posts = import.meta.glob('#lib/posts/**/*.md', {
	query: '?metadata',
	import: 'metadata',
	eager: true
});

const routedPosts = import.meta.glob("#routes/blog/post/**/*.md", {
	query: '?metadata',
	import: 'metadata',
	eager: true
});

const final = [
	...Object.entries(posts).map(([path, metadata]) => ({
			slug: path.split('/')[1],
			...metadata
	})),
	...Object.entries(routedPosts).map(([path, metadata]) => ({
		slug: path.replace("/src/routes/blog/post/", "").replace("/+page.md", ""),
		...metadata
	}))
];

export function load() {
	return {
		posts: final
	};
}
