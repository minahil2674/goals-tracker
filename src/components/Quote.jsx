import { useState, useEffect } from 'react'

const Quote = () => {
  const [quote, setQuote] = useState('')
  const [author, setAuthor] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchQuote = async () => {
      try {
        setIsLoading(true)
        const res = await fetch('https://api.quotable.io/random?tags=motivational')
        const data = await res.json()
        setQuote(data.content)
        setAuthor(data.author)
      } catch (err) {
        setQuote("Progress is progress, no matter how small.")
        setAuthor("Anonymous")
      } finally {
        setIsLoading(false)
      }
    }

    fetchQuote()
    
    // Refresh quote every 30 minutes
    const interval = setInterval(fetchQuote, 1800000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="quote">
      {isLoading ? (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="loading"></div>
          <span>Loading inspiration...</span>
        </div>
      ) : (
        <>
          <blockquote>{quote}</blockquote>
          {author && <cite>— {author}</cite>}
        </>
      )}
    </div>
  )
}

export default Quote