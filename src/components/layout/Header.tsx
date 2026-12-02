import { Link } from 'react-router'

export default function Header() {
  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="title">
          <span>Countries of the World</span>
        </Link>

        <button>
          Dark Mode
        </button>
      </div>
    </header>
  )
}
