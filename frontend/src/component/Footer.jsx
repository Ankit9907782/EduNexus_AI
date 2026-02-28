// import React from "react";

// export default function Footer() {
//   return (
//     <footer className="bg-blue-900 text-white mt-10">
//       <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
//         <p>© 2026 EduTrack AI. All rights reserved.</p>
//         <div className="space-x-4">
//           <a href="#" className="hover:text-blue-300">Privacy</a>
//           <a href="#" className="hover:text-blue-300">Terms</a>
//         </div>
//       </div>
//     </footer>
//   );
// }

export default function Footer() {
  return (
    <footer className="h-14 bg-blue-950 text-white flex items-center justify-center text-sm">
      {/* © 2026 EduBot • Smart Education Platform */}
      <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
        <p>© 2026 EduTrack AI. All rights reserved.</p>
        <div className="space-x-4">
          <a href="#" className="hover:text-blue-300">Privacy</a>
          <a href="#" className="hover:text-blue-300">Terms</a>
        </div>
      </div>
    </footer>
  );
}
