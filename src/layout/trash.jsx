    <div className="flex h-screen w-full overflow-hidden bg-amber-600 font-albertSans">
      {/* Left Sidebar */}
      <aside className="w-[18%] bg-[#081E36] border-r border-[#F5F5F50D] overflow-y-auto">
        <Sidebar />
      </aside>

     {/* Main Content Area */}
      <main className="flex flex-col w-full">
        {/* Top Navbar */}
        <header className="w-full bg-amber-600 border-b border-gray-200">
          <DashboardNavbar />
        </header>

      <div className="flex flex-grow overflow-hidden">
          {/* Scrollable Content */}
          <section cla ssName="flex-1 overflow-y-auto p-4">
            {children}
          </section>

      {/* Right Sidebar */}
      <aside className="w-[30%] bg-blue-900 border-l border-[#F5F5F50D] overflow-y-auto p-4 hidden lg:block">
          <Sidebar2 />
      </aside>
      </div>
      </main>
    </div>