export default function BSOD() {
  return (
    <div className="fixed inset-0 bg-[#0000AA] text-white font-mono p-8 z-[9999]" data-testid="bsod-screen">
      <div className="text-center mb-8">
        <h1 className="text-xl font-bold mb-4">Windows</h1>
        <p className="mb-4">A problem has been detected and Windows has been shut down to prevent damage to your computer.</p>
        <p className="font-bold mb-8">SYSTEM32_DELETED</p>
        
        <div className="text-left max-w-2xl mx-auto text-sm space-y-2">
          <p>If this is the first time you've seen this Stop error screen, restart your computer. If this screen appears again, follow these steps:</p>
          
          <p className="mt-4">Check to make sure any new hardware or software is properly installed. If this is a new installation, ask your hardware or software manufacturer for any Windows updates you might need.</p>
          
          <p className="mt-4">If problems continue, disable or remove any newly installed hardware or software. Disable BIOS memory options such as caching or shadowing. If you need to use Safe Mode to remove or disable components, restart your computer, press F8 to select Advanced Startup Options, and then select Safe Mode.</p>
          
          <p className="mt-8">Technical information:</p>
          <p>*** STOP: 0x00000001 (0x00000000, 0x00000000, 0x00000000, 0x00000000)</p>
        </div>
      </div>
    </div>
  );
}
