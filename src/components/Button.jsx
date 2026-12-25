import React from 'react'

function Button({className,name,type='button',onClick}) {
  return (
    <>
        <button className={className}
        type={type} onClick={onClick}
        >
            {name}
        </button>
    </>
  )
}

export default Button