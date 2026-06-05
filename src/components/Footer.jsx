import { resourcesLinks, communityLinks, platformLinks } from "../constants"

const Footer = () => {
  return (
        <footer className="mt-20 border-t border-neutral-700 py-10">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                    <h2 className="font-semibold mb-4 text-md">Ressources</h2>
                    <ul className="space-y-2">
                        {resourcesLinks.map((ressource, index)=>(
                            <li key={index}>
                                <a href={ressource.href} className="text-neutral-300 hover:text-white">{ressource.text}</a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h2 className="font-semibold mb-4 text-md">Platform</h2>
                    <ul className="space-y-2">
                        {platformLinks.map((ressource, index)=>(
                            <li key={index}>
                                <a href={ressource.href} className="text-neutral-300 hover:text-white">{ressource.text}</a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h2 className="font-semibold mb-4 text-md">Community</h2>
                    <ul className="space-y-2">
                        {communityLinks.map((ressource, index)=>(
                            <li key={index}>
                                <a href={ressource.href} className="text-neutral-300 hover:text-white">{ressource.text}</a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

        </footer>
  )
}

export default Footer