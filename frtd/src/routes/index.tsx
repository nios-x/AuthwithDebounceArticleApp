import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { WEBURL } from '#/config'

export const Route = createFileRoute('/')({ component: App })

type Article = {
  _id: string
  title: string
  content: string
  authorEmail: string
  publishedAt: string
}

function App() {
  const [articles, setArticles] = useState<Article[]>([])
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    authorEmail: '',
  })
  const [alert, setAlert] = useState('')
  const [input, setInput] = useState('')
  async function loadArticles() {
    try {
      const response = await fetch(`${WEBURL}/api/articles?q=${input}`, {
        credentials: 'include',
      })
      if (response.ok) {
        const data = await response.json()
        setArticles(data)
      }
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
  const timeout = setTimeout(() => {
    loadArticles()
  }, 1000)

  return () => clearTimeout(timeout)
}, [input])

  const createArticle = async (e: React.FormEvent) => {
    e.preventDefault()
    setAlert('')

    try {
      const response = await fetch(`${WEBURL}/api/articles`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()
      if (response.ok && result.status === 'success') {
        setAlert('Article posted successfully.')
        setFormData({ title: '', content: '', authorEmail: '' })
        setArticles((prev) => [
          {
            _id: result.article._id,
            title: result.article.title,
            content: result.article.content,
            authorEmail: result.article.authorEmail || formData.authorEmail,
            publishedAt: result.article.publishedAt,
          },
          ...prev,
        ])
      } else {
        setAlert(result.message || 'Unable to post article.')
      }
    } catch (error) {
      console.error(error)
      setAlert('Unable to connect to server.')
    }
  }

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <main className="min-h-screen bg-gray-100 text-black">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">Articles</h1>
            <p className="text-sm text-gray-600">Post and view articles from the app.</p>
          </div>
          <div className="space-x-2 text-sm">
            <Link to="/login" className="text-blue-600 hover:underline">
              Login
            </Link>
            <Link to="/create" className="text-blue-600 hover:underline">
              Create Account
            </Link>
          </div>
        </div>

        <section className="bg-white rounded-2xl shadow p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">New Article</h2>
          {alert && <p className="mb-4 text-sm text-green-700">{alert}</p>}
          <form className="space-y-4" onSubmit={createArticle}>
            <div>
              <label htmlFor="authorEmail " className="block text-sm font-medium mb-1">
                Author email
              </label>
              <input
                id="authorEmail"
                name="authorEmail"
                type="email"
                value={formData.authorEmail}
                onChange={handleOnChange}
                placeholder="author@example.com"
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label htmlFor="title" className="block text-sm font-medium mb-1">
                Title
              </label>
              <input
                id="title"
                name="title"
                type="text"
                value={formData.title}
                onChange={handleOnChange}
                placeholder="Article title"
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label htmlFor="content" className="block text-sm font-medium mb-1">
                Content
              </label>
              <textarea
                id="content"
                name="content"
                value={formData.content}
                onChange={handleOnChange}
                placeholder="Write your article content here"
                rows={6}
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Publish Article
            </button>
          </form>
        </section>Enter
        <input type="text" value={input} className='bg-red-100 ml-2' onChange={(e)=>setInput(e.target.value)} />
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Latest Articles</h2>
          {articles.length === 0 ? (
            <div className="rounded-2xl bg-white shadow p-6 text-gray-600">
              No articles yet. Publish the first one!
            </div>
          ) : (
            articles.map((article) => (
              <article key={article._id} className="rounded-2xl bg-white shadow p-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3">
                  <div>
                    <h3 className="text-xl font-semibold">{article.title}</h3>
                    <p className="text-sm text-gray-500">by {article.authorEmail}</p>
                  </div>
                  <time className="text-sm text-gray-500">
                    {new Date(article.publishedAt).toLocaleString()}
                  </time>
                </div>
                <p className="text-gray-700 whitespace-pre-line">{article.content}</p>
              </article>
            ))
          )}
        </section>
      </div>
    </main>
  )
}
