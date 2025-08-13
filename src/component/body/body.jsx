import { Card } from "./card"
import 'remixicon/fonts/remixicon.css'
export function Body(){
    return <>
        <div className="w-full h-[80vh]  ">

            <div className=" h-full flex overflow-scroll" style={{scrollbarWidth: 'none'}}>
                <div className="shrink-0 h-full w-full bg-[url('src/image/grand-batiment-brique-tour-qui-dit-universite-amerique_551880-7776.jpg')] bg-cover bg-center">
                    <div className="flex flex-col text-white justify-center items-center h-full bg-black/50">
                        
                        <h1 className="text-6xl font-bold">Bienvenue dans Notre Université</h1> 
                        <div className="text-lg mt-4 max-w-2xl text-center  ">
                            Bienvenue à tous les étudiants dans cette nouvelle année universitaire ! Nous sommes ravis de vous accueillir et de vous accompagner dans votre parcours.
                        </div>
                    </div>
                </div>  
                <div className="shrink-0 h-full w-full bg-[url('src/image/csm_CEREMONIE_RDD_INFOCOM_03_2024__137_b_a3a9f00885.jpg')] bg-cover bg-center ">
                    <div className="flex flex-col text-white justify-center items-center h-full bg-black/50">
                        <h1 className="text-6xl font-bold">De L'excellence</h1> 
                        <div className="text-lg mt-4 max-w-2xl text-center">
                           Célébrez votre réussite : Votre diplôme, votre avenir commence maintenant!
                        </div>
                    </div>
                </div>  
                <div className="shrink-0 h-full w-full bg-[url('src/image/bouchent-mains-tenant-diplomes-casquettes_23-2148950575.jpg')] bg-cover bg-center bg-no-repeat ">
                    <div className="flex flex-col text-white justify-center items-center h-full bg-black/50">
                        <h1 className="text-6xl font-bold">Pourquoi</h1> 
                        <div className="text-lg mt-4 max-w-2xl text-center">
                           Une expérience universitaire hors du commun : rejoignez SERDI University pour une formation de qualité
                        </div>
                    </div>
                </div>  
            </div>
        </div>
        <div className="w-full  h-fit my-6">
                <div className=" bg-[url('src/image/h9kngYdYu01U10vFAXlhRKr26jIIk4Uh70jqn1v9.jpeg')]w-[80%] mx-auto grid grid-cols-3 gap-4 p-4">
                    <div className=" flex flex-col justify-evenly  border-b-1 border-black max-h-60 border-r-1 p-4 hover:shadow-2xl shadow-gray-400 hover:transition-all hover:duration ">
                        <h1 className="my-5 text-2xl font-bold">Faculté</h1>
                        <a href="" className="text-red-600 text-lg  p-1 rounded w-fit">Learn More  <i class="ri-arrow-right-fill"></i>
                        </a>
                    </div>
                    <div className="flex flex-col justify-evenly  border-b-1 border-black border-r-1 p-4 hover:shadow-2xl shadow-gray-400 hover:transition-all hover:duration ">
                        <h1 className="my-5 text-2xl font-bold">Admission</h1>
                        <a href="" className="text-red-600 text-lg p-1 rounded w-fit">Learn More <i class="ri-arrow-right-fill"></i></a>
                    </div>
                    <div className="flex flex-col justify-evenly  border-b-1 border-black border-r-1 p-4 hover:shadow-2xl shadow-gray-400 hover:transition-all hover:duration ">
                        <h1 className="my-5 text-2xl font-bold">Evenement</h1>
                        <a href="" className="text-red-600 text-lg  p-1 rounded w-fit">Learn More <i class="ri-arrow-right-fill"></i></a>
                    </div>
                    <div className="flex flex-col justify-evenly   border-black border-r-1 p-4 hover:shadow-2xl shadow-gray-400 hover:transition-all hover:duration ">
                        <h1 className="my-5 text-2xl font-bold">News</h1>
                        <a href="" className="text-red-600 text-lg p-1 rounded w-fit">Learn More <i class="ri-arrow-right-fill"></i></a>
                    </div>
                    <div className="flex flex-col justify-evenly   border-black border-r-1 p-4 hover:shadow-2xl shadow-gray-400 hover:transition-all hover:duration ">
                        <h1 className="my-5 text-2xl font-bold">Etudiants</h1>
                        <a href="" className="text-red-600 text-lg  p-1 rounded w-fit">Learn More <i class="ri-arrow-right-fill"></i></a>
                    </div>
                    <div className="flex flex-col justify-evenly  border-black border-r-1 p-4 hover:shadow-2xl shadow-gray-400 hover:transition-all hover:duration ">
                        <h1 className="my-5 text-2xl font-bold">A propos</h1>
                        <a href="" className="text-lg text-red-600 p-1 rounded w-fit">Learn More <i class="ri-arrow-right-fill"></i></a>
                    </div>
                    
                    
                </div>
        </div>
        <div className="w-full">
            <div className="w-[100%] mx-auto">
                <h1 className=" text-2xl text-gray-900 font-bold  mx-2">NEWS <sup className="underline border-l-1 border-black mx-2  text-blue-500"><span className="mx-2 ">All News</span></sup></h1>
                <div className="grid grid-cols-3 gap-4 p-4 my-6 ">
                    <Card image="bg-[url('src/image/22328.webp')] " nom="Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, cumque."/>
                    <Card image="bg-[url('src/image/7_covid_traitement_72dpi.jpg')]" nom="Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, cumque."/>
                    <Card image="bg-[url('src/img/2.jpg')]" nom="Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, cumque."/>
                    
                </div>
            </div>
        </div>
        <div className="w-full bg-gray-900 p-2">
            <div className="w-[100%] mx-auto">
                <h1 className=" text-2xl text-white font-bold  mx-auto opacity-60">Evenements</h1>
                <div className="grid grid-cols-3 gap-4 p-4 my-6  transition-colors-duration-100">
                    <Card image="bg-[url('src/image/istock-1387090964.jpg')]" nom="rencontre avec les specialistes dans la sante."/>
                    <Card image="bg-[url('src/image/250626_photo-visite-ministre-28-1024x771.jpg.webp')]" nom="visite du ministre des enseignements superieure."/>
                    <Card image="bg-[url('src/image/Couv.jpg')]" nom="remise des diplomes de bts."/>
                    
                </div>
            </div>
        </div>
         <div className="w-full bg-gray-900 margintop   ">
            <div className="w-[100%] mx-auto">
                <h1 className=" text-2xl text-white font-bold  mx-auto opacity-60">Why studing at serdi</h1>
                <div className="grid grid-cols-3 gap-4 p-4 my-6">
                    <Card image="bg-[url('src/image/h9kngYdYu01U10vFAXlhRKr26jIIk4Uh70jqn1v9.jpeg')]" nom="diversite culturel."/>
                    <Card image="bg-[url('src/image/groupe-etudiant-enfant-jouant-guitare-chantant-chansons-ensemble-dans-parc-ete_28914-1182.jpg')]" nom="possibilite d'itegrer des centre de loisir au choix."/>
                    <Card image="bg-[url('src/image/Salleinfolyc1.jpg')]" nom="un programme academique bien structurer et diversifier pour rpondre a vos attentes."/>
                    
                </div>
            </div>
        </div>
  

    </>
}