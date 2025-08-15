import { assets } from "../assets/assets"

const Footer = () => {
  return (
      <footer className="w-full px-6 pt-8 my-16 text-gray-300 bg-black md:px-16 lg:px-36">
          <div className="flex flex-col justify-between w-full gap-10 pb-10 border-b border-gray-500 md:flex-row">
              <div className="md:max-w-96">
                  <img alt="" className="bg-white h-11" src={assets.logo} />
                  <p className="mt-6 text-sm">
                      Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
                  </p>
                  <div className="flex items-center gap-2 mt-4">
                      <img src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/refs/heads/main/assets/appDownload/googlePlayBtnBlack.svg" alt="google play" className="w-auto h-10 border border-white rounded" />
                      <img src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/refs/heads/main/assets/appDownload/appleStoreBtnBlack.svg" alt="app store" className="w-auto h-10 border border-white rounded" />
                  </div>
              </div>
              <div className="flex items-start flex-1 gap-20 md:justify-end md:gap-40">
                  <div>
                      <h2 className="mb-5 font-semibold">Company</h2>
                      <ul className="space-y-2 text-sm">
                          <li><a href="#">Home</a></li>
                          <li><a href="#">About us</a></li>
                          <li><a href="#">Contact us</a></li>
                          <li><a href="#">Privacy policy</a></li>
                      </ul>
                  </div>
                  <div>
                      <h2 className="mb-5 font-semibold">Get in touch</h2>
                      <div className="space-y-2 text-sm">
                          <p>+1-234-567-890</p>
                          <p>contact@example.com</p>
                      </div>
                  </div>
              </div>
          </div>
          <p className="pt-4 pb-5 text-sm text-center">
              Copyright {new Date().getFullYear()} © <a href="https://prebuiltui.com">PrebuiltUI</a>. All Right Reserved.
          </p>
      </footer>
  )
}

export default Footer