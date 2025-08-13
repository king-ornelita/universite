export function Header(){
    return <>
          {/* <li><a href="">Contacts</a></li>
              <li><a href="">Visite</a></li>
              <li><a href="">Blog</a></li> */}
      <header className='w-full p-9 bg-gray-900 text-white font-semibold fixed top-0 z-50'>
        <nav className='flex justify-between items-center w-[80%] mx-auto'>
          <div><a href=""><img src="src/image/logo.png" alt="" height="80px" width="50px" className='rounded'/></a></div>
          <div className=''>
            {/* <link rel="stylesheet" href="https://unpkg.com/flowbite@1.4.4/dist/flowbite.min.css" /> */}


            <ul className='flex items-center gap-4'>
              <li className='relative group   '>
                <a href="" className='py-2 px-4  rounded hover:transition-all hover:bg-gray-400 duration-1000'>Offre de Formation</a>
                <ul className='absolute top-8 left-0 bg-white text-black shadow-lg rounded w-max hidden group-hover:block hover:transion-all hover:duration-700'>
                  <li className='p-2 hover:bg-gray-400/55 text-normal hover:cursor-pointer  hover:duration-700 '>Licence</li>
                  <li className='p-2 hover:bg-gray-400/55 text-normal hover:cursor-pointer  hover:duration-700 ' >Departements</li>
                  <li className='p-2 hover:bg-gray-400/55 text-normal hover:cursor-pointer  hover:duration-700 '>Laboratoire de recherche</li>
                </ul>
              </li>
              <li className='relative group'>
                <a href="" className='py-2 px-4 rounded hover:transition-all hover:bg-blue-700 rounded transition-colors duration-2000'>Admission</a>
                <ul className='absolute top-8 text-black left-0 bg-white shadow-lg rounded w-max hidden group-hover:block hover:transion-all'>
                  <li className='p-2 hover:bg-gray-400/55 text-normal hover:cursor-pointer  hover:duration-700 '>Condition d'admissions</li>
                  <li className='p-2 hover:bg-gray-400/55 text-normal hover:cursor-pointer  hover:duration-700 '>Procedures d'admission</li>
                  <li className='p-2 hover:bg-gray-400/55 text-normal hover:cursor-pointer  hover:duration-700 '>Calendrier academique</li>
                </ul>
              </li>
              <li className='relative group   '>
                <a href=" " className='py-2 px-4 rounded hover:transition-all hover:bg-blue-700 rounded transition-colors duration-2000'>Actualité et evenement</a>
                <ul className='absolute top-8 left-0  text-black bg-white shadow-lg rounded w-max hidden group-hover:block hover:transion-all'>
                  <li className='p-2 hover:bg-gray-400/55 text-normal hover:cursor-pointer  hover:duration-700 '>Actualités</li>
                  <li className='p-2 hover:bg-gray-400/55 text-normal hover:cursor-pointer  hover:duration-700 '>Evenement</li>
                  <li className='p-2 hover:bg-gray-400/55 text-normal hover:cursor-pointer  hover:duration-700 '>Initiative Etudiant</li>
                  <li className='p-2 hover:bg-gray-400/55 text-normal hover:cursor-pointer  hover:duration-700 '>Calendrier academique</li>
                </ul>

              </li>
              <li className='relative group   '>
                <a href="" className='py-2 px-4 rounded hover:transition-all hover:bg-blue-700 rounded transition-colors duration-2000'>Alumni</a>
                <ul className='absolute top-8 left-0  text-black bg-white shadow-lg rounded w-max hidden group-hover:block hover:transion-all'>
                  <li className='p-2 hover:bg-gray-400/55 text-normal hover:cursor-pointer  hover:duration-700 '>Temoignages</li>
                  <li className='p-2 hover:bg-gray-400/55 text-normal hover:cursor-pointer  hover:duration-700 '>Anciens etudiants</li>
                  <li className='p-2 hover:bg-gray-400/55 text-normal hover:cursor-pointer  hover:duration-700 '>Contacter un Mentorat</li>
                </ul>
              </li>
              <li className='relative group'>
                <a href="" className='py-2 px-4 hover:bg-blue-700 rounded transition-colors duration-2000'>A Propos</a>
                <ul className='absolute top-8 left-0  text-black bg-white shadow-lg rounded w-max hidden group-hover:block hover:transion-all'>
                  <li className='p-2 hover:bg-gray-400/55 text-normal hover:cursor-pointer  hover:duration-700  '>Historique</li>
                  <li className='p-2 hover:bg-gray-400/55 text-normal hover:cursor-pointer  hover:duration-700 '>Missions et valeurs</li>
                  <li className='p-2  hover:bg-gray-400/55 text-normal hover:cursor-pointer  hover:duration-700 '>Partenariat</li>
                </ul>
              </li>
              <li className='relative group'>
                
               <a href=""> <button className="mt-1 w-full bg-yellow-500 px-6 py-3 text-sm font-bold tracking-wide text-green uppercase transition-none hover:bg-yellow-600 sm:mt-0 sm:w-auto sm:shrink-0">Sign Up
                </button></a>
              </li>
                    
                
                    {/*< div class="relative text-lg bg-transparent text-gray-800">
                      <div class="flex items-center border-b border-b-2 border-teal-500 py-2">
                      <input class="bg-transparent border-none mr-3 px-2 leading-tight focus:outline-none" type="text" placeholder="Search"/>
                      <button type="submit" class="absolute right-0 top-0 mt-3 mr-4">
                          <svg class="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" id="Capa_1" x="0px" y="0px" viewBox="0 0 56.966 56.966" style="enable-background:new 0 0 56.966 56.966;" xml:space="preserve" width="512px" height="512px">
                              <path d="M55.146,51.887L41.588,37.786c3.486-4.144,5.396-9.358,5.396-14.786c0-12.682-10.318-23-23-23s-23,10.318-23,23  s10.318,23,23,23c4.761,0,9.298-1.436,13.177-4.162l13.661,14.208c0.571,0.593,1.339,0.92,2.162,0.92  c0.779,0,1.518-0.297,2.079-0.837C56.255,54.982,56.293,53.08,55.146,51.887z M23.984,6c9.374,0,17,7.626,17,17s-7.626,17-17,17  s-17-7.626-17-17S14.61,6,23.984,6z"/>
                          </svg>
                      </button>
                      </div>
                    </div>  */}    
                               
                              
            </ul>
          </div>
        </nav>
      </header>
    </>
}