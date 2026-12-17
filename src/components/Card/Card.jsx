function Card({ children, className = '', onClick }) {
  return (
    <article className={`cartao ${className}`} onClick={onClick}>
      {children}
    </article>
  )
}

export default Card