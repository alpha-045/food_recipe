
import './recipe.css'

export default function recipe({ articles }) {


    return (
        <>
            {
                articles.map((articl) => {
                    return <article>
                        <h1>{articl.strMeal}</h1>
                        <ul>
                            {
                                Array.from({length:20},(_,index)=>{
                                    let item =index+1;
                                    const  strIngredient = articl[`strIngredient${item}`];
                                    const  strMeasure = articl[`strMeasure${item}`];
                                    return strIngredient!='' && strMeasure !='' ? <li>{strIngredient+'   '+strMeasure}</li> :null
                                })

                            }
                        </ul>
                        <img src={articl.strMealThumb} />
                    </article>
                })
            }
        </>

    )
}