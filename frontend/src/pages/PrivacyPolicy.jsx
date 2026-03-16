import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200">
      {/* Header */}
      <header className="bg-gray-950 border-b border-gray-800 py-6">
        <div className="container mx-auto px-4">
          <a href="/" className="inline-flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img 
              src="https://customer-assets.emergentagent.com/job_mobile-game-studio-21/artifacts/ahzde3lv_unnamed.png" 
              alt="Stubborn Gaming Studios"
              className="w-12 h-12 object-contain"
            />
            <div>
              <h1 className="text-xl font-bold text-white">Stubborn Gaming Studios</h1>
              <p className="text-xs text-gray-400">Privacy Policy</p>
            </div>
          </a>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Privacy Policy</h1>
        
        <div className="prose prose-invert max-w-none space-y-6">
          <p className="text-lg leading-relaxed">
            All the applications and games built by STUBBORN are free to use. This SERVICE is provided by STUBBORN at no cost and is intended for use as is.
          </p>

          <p className="leading-relaxed">
            This page is used to inform visitors regarding my policies with the collection, use, and disclosure of Personal Information if anyone decided to use my Service.
          </p>

          <p className="leading-relaxed">
            If you choose to use my Service, then you agree to the collection and use of information in relation to this policy. The Personal Information that I collect is used for providing and improving the Service. I will not use or share your information with anyone except as described in this Privacy Policy.
          </p>

          <p className="leading-relaxed">
            The terms used in this Privacy Policy have the same meanings as in our Terms and Conditions, which is accessible at Switch The Ball unless otherwise defined in this Privacy Policy.
          </p>

          <h2 className="text-2xl font-bold text-white mt-12 mb-4">Information Collection and Use</h2>
          <p className="leading-relaxed">
            For a better experience, while using our Service, I may require you to provide us with certain personally identifiable information, including but not limited to Data to store the high score and to display ads. The information that I request will be retained on your device and is not collected by me in any way.
          </p>

          <p className="leading-relaxed">
            The app does use third party services that may collect information used to identify you.
          </p>

          <p className="leading-relaxed">
            Link to privacy policy of third party service providers used by the app:
          </p>

          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>
              <a href="https://www.google.com/policies/privacy/" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-pink-400 transition-colors">
                Google Play Services
              </a>
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-12 mb-4">Log Data</h2>
          <p className="leading-relaxed">
            I want to inform you that whenever you use my Service, in a case of an error in the app I collect data and information (through third party products) on your phone called Log Data. This Log Data may include information such as your device Internet Protocol ("IP") address, device name, operating system version, the configuration of the app when utilizing my Service, the time and date of your use of the Service, and other statistics.
          </p>

          <h2 className="text-2xl font-bold text-white mt-12 mb-4">Cookies</h2>
          <p className="leading-relaxed">
            Cookies are files with a small amount of data that are commonly used as anonymous unique identifiers. These are sent to your browser from the websites that you visit and are stored on your device's internal memory.
          </p>

          <p className="leading-relaxed">
            This Service does not use these "cookies" explicitly. However, the app may use third party code and libraries that use "cookies" to collect information and improve their services. You have the option to either accept or refuse these cookies and know when a cookie is being sent to your device. If you choose to refuse our cookies, you may not be able to use some portions of this Service.
          </p>

          <h2 className="text-2xl font-bold text-white mt-12 mb-4">Service Providers</h2>
          <p className="leading-relaxed">
            I may employ third-party companies and individuals due to the following reasons:
          </p>

          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>To facilitate our Service;</li>
            <li>To provide the Service on our behalf;</li>
            <li>To perform Service-related services; or</li>
            <li>To assist us in analyzing how our Service is used.</li>
          </ul>

          <p className="leading-relaxed mt-4">
            I want to inform users of this Service that these third parties have access to your Personal Information. The reason is to perform the tasks assigned to them on our behalf. However, they are obligated not to disclose or use the information for any other purpose.
          </p>

          <h2 className="text-2xl font-bold text-white mt-12 mb-4">Security</h2>
          <p className="leading-relaxed">
            I value your trust in providing us your Personal Information, thus we are striving to use commercially acceptable means of protecting it. But remember that no method of transmission over the internet, or method of electronic storage is 100% secure and reliable, and I cannot guarantee its absolute security.
          </p>

          <h2 className="text-2xl font-bold text-white mt-12 mb-4">Links to Other Sites</h2>
          <p className="leading-relaxed">
            This Service may contain links to other sites. If you click on a third-party link, you will be directed to that site. Note that these external sites are not operated by me. Therefore, I strongly advise you to review the Privacy Policy of these websites. I have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.
          </p>

          <h2 className="text-2xl font-bold text-white mt-12 mb-4">Children's Privacy</h2>
          <p className="leading-relaxed">
            These Services do not address anyone under the age of 13. I do not knowingly collect personally identifiable information from children under 13. In the case I discover that a child under 13 has provided me with personal information, I immediately delete this from our servers. If you are a parent or guardian and you are aware that your child has provided us with personal information, please contact me so that I will be able to do necessary actions.
          </p>

          <h2 className="text-2xl font-bold text-white mt-12 mb-4">Changes to This Privacy Policy</h2>
          <p className="leading-relaxed">
            I may update our Privacy Policy from time to time. Thus, you are advised to review this page periodically for any changes. I will notify you of any changes by posting the new Privacy Policy on this page. These changes are effective immediately after they are posted on this page.
          </p>

          <h2 className="text-2xl font-bold text-white mt-12 mb-4">Contact Us</h2>
          <p className="leading-relaxed">
            If you have any questions or suggestions about my Privacy Policy, do not hesitate to contact me at{' '}
            <a href="mailto:contact@stubborngamingstudios.com" className="text-purple-400 hover:text-pink-400 transition-colors">
              contact@stubborngamingstudios.com
            </a>
          </p>
        </div>

        {/* Back to Home Button */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <a 
            href="/"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-xl transition-all duration-300 transform hover:scale-105"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m12 19-7-7 7-7"/>
              <path d="M19 12H5"/>
            </svg>
            Back to Home
          </a>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-950 border-t border-gray-800 py-8 mt-20">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          <p>© 2026 Stubborn Gaming Studios. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default PrivacyPolicy;
