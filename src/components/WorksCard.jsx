import React, { Children } from 'react'
import worksCardStyle from "../styles/WorksCard.module.css"

const WorksCard = ({title, image, children, materials}) => {
  return (
    <div className={worksCardStyle.container}>
      <div>
        <img src={image} alt={title} />
      </div>
      <h2>{title}</h2>
      <p>{children}</p>

      <ul className={worksCardStyle.materialList}>
        {materials.map((material) => (
          <li key={material.id}>
            {material.tool}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default WorksCard