import React from 'react'

function Links({ className = '' }) {
  return (
    <div className={`links ${className}`.trim()}>
      <a href="https://www.tiktok.com/@anna.harbour" target="_blank" rel="noreferrer noopener" aria-label="TikTok"><i className="fa-brands fa-tiktok"></i></a>
      <a href="https://www.youtube.com/@Anna.C.Harbour" target="_blank" rel="noreferrer noopener" aria-label="YouTube"><i className="fa-brands fa-youtube"></i></a>
      <a href="https://www.instagram.com/anna.harbour/" target="_blank" rel="noreferrer noopener"><i className="fa-brands fa-square-instagram"></i></a>
      <a href="https://www.facebook.com/anna.c.harbour/" target="_blank" rel="noreferrer noopener"><i className="fa-brands fa-square-facebook"></i></a>
      <a href="https://twitter.com/AnnaHarbour" target="_blank" rel="noreferrer noopener"><i className="fa-brands fa-square-twitter"></i></a>
    </div>
  )
}

export default Links