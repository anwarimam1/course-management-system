import React from 'react'
import { useNavigate } from 'react-router-dom';

const Logo = () => {
  const navigate = useNavigate();
  return (
    <div className="text-2xl font-bold text-amber-600 cursor-pointer" onClick={() => navigate('/')}>
      EduSpiders
    </div>
  )
}

export default Logo