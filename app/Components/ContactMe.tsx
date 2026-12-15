import style from "@/app/style.module.css"
export default function ContactMe(){
    return(
        <div className={style.contactMeParent}>
            <div className={`${style.section} ${style.contactMe} ${style.fadeIn}`}>
                <div>
                    <p className={style.contactMeHeadings}><b> Gmail </b> </p> 
                    <p> ramtejeshreddymaddi@gmail.com</p>
                </div>
                <div>
                    <a href="https://www.linkedin.com/in/ram-tejesh-reddy-maddi-813a25226/" target="blank">
                        <p className={style.contactMeHeadings}> <b> LinkedIn </b> </p> 
                        <p> Ram Tejesh Reddy Maddi </p>
                    </a>
                </div>
                <div>
                    <a href="https://github.com/ramtejeshmaddi" target="blank">
                        <p className={style.contactMeHeadings}> <b> Github </b> </p> 
                        <p> ramtejeshmaddi </p>
                    </a>
                </div>
            </div>
        </div>
    )
}