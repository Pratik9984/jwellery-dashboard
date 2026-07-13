<template>
  <div class="flex min-h-screen bg-white text-ink">
    
    <!-- Toast Notifications Container -->
    <div class="fixed top-5 right-5 z-[9999] flex flex-col gap-3.5 max-w-sm pointer-events-none">
      <div v-for="toast in toasts" :key="toast.id" 
           class="pointer-events-auto flex items-start gap-3 rounded-lg border border-steel/20 bg-white/95 backdrop-blur-md p-4 text-xs font-semibold text-ink shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300">
        <span v-if="toast.type === 'success'" class="h-4.5 w-4.5 bg-sage text-white flex items-center justify-center rounded-full text-[10px] shrink-0">✓</span>
        <span v-else class="h-4.5 w-4.5 bg-rust text-white flex items-center justify-center rounded-full text-[10px] shrink-0">!</span>
        <div class="flex-1">
          <p class="leading-snug select-text">{{ toast.message }}</p>
        </div>
      </div>
    </div>

    <!-- Sidebar Navigation (Desktop) -->
    <aside class="hidden md:flex w-64 bg-bone border-r border-steel/15 flex-col justify-between shrink-0">
      <div>
        <!-- Brand logo header -->
        <div class="p-6 border-b border-steel/15 flex flex-col">
          <span class="font-bold tracking-[0.25em] text-lg text-ink uppercase">Aurum</span>
          <span class="text-[9px] font-mono text-steel uppercase tracking-widest mt-1">Admin Panel v1.0</span>
        </div>
        
        <!-- Navigation items list -->
        <nav class="p-4 space-y-1.5">
          <button v-for="tab in tabs" :key="tab.id"
                  @click="activeTab = tab.id"
                  :class="['w-full flex items-center gap-3.5 px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer',
                           activeTab === tab.id 
                             ? 'bg-ink text-white shadow-sm' 
                             : 'text-steel hover:text-ink hover:bg-bone-dark']">
            <span class="w-5 h-5 flex items-center justify-center font-mono text-sm leading-none">
              {{ tab.symbol }}
            </span>
            {{ tab.name }}
          </button>
        </nav>
      </div>
      
      <!-- Footer details -->
      <div class="p-6 border-t border-steel/15 text-xxs font-mono text-steel leading-relaxed">
        <p>&copy; 2026 Aurum Jewels.</p>
        <p class="mt-1">Standalone Vue 3 client administration app.</p>
      </div>
    </aside>

    <!-- Mobile Sidebar Drawer -->
    <div v-if="isMobileMenuOpen" class="md:hidden fixed inset-0 z-50 flex">
      <!-- Backdrop -->
      <div class="fixed inset-0 bg-black/55 backdrop-blur-xs" @click="isMobileMenuOpen = false"></div>
      
      <!-- Drawer menu content -->
      <aside class="relative flex w-64 max-w-xs flex-1 flex-col bg-bone border-r border-steel/15 p-0 animate-in slide-in-from-left duration-300">
        <!-- Close button inside sidebar header -->
        <div class="flex items-center justify-between p-6 border-b border-steel/15">
          <div class="flex flex-col text-left">
            <span class="font-bold tracking-[0.25em] text-lg text-ink uppercase">Aurum</span>
            <span class="text-[9px] font-mono text-steel uppercase tracking-widest mt-1">Admin Panel v1.0</span>
          </div>
          <button @click="isMobileMenuOpen = false" class="p-1 text-steel hover:text-ink text-base transition-colors cursor-pointer font-bold">✕</button>
        </div>
        
        <!-- Navigation items list -->
        <nav class="p-4 space-y-1.5 flex-1">
          <button v-for="tab in tabs" :key="tab.id"
                  @click="activeTab = tab.id; isMobileMenuOpen = false"
                  :class="['w-full flex items-center gap-3.5 px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer',
                           activeTab === tab.id 
                             ? 'bg-ink text-white shadow-sm' 
                             : 'text-steel hover:text-ink hover:bg-bone-dark']">
            <span class="w-5 h-5 flex items-center justify-center font-mono text-sm leading-none">
              {{ tab.symbol }}
            </span>
            {{ tab.name }}
          </button>
        </nav>
        
        <!-- Footer details -->
        <div class="p-6 border-t border-steel/15 text-xxs font-mono text-steel leading-relaxed">
          <p>&copy; 2026 Aurum Jewels.</p>
          <p class="mt-1">Standalone Vue 3 client administration app.</p>
        </div>
      </aside>
    </div>

    <!-- Main Workspace Container -->
    <main class="flex-1 bg-white flex flex-col overflow-y-auto">
      
      <!-- Top header bar -->
      <header class="h-16 border-b border-steel/15 px-4 md:px-8 flex items-center justify-between bg-white/70 backdrop-blur-md sticky top-0 z-40 select-none">
        <div class="flex items-center gap-3">
          <!-- Hamburger menu button on mobile -->
          <button @click="isMobileMenuOpen = true" class="md:hidden p-1.5 -ml-1 text-ink hover:bg-bone rounded transition-colors cursor-pointer" aria-label="Open sidebar menu">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="w-5 h-5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
          
          <div class="flex items-center gap-2 font-display text-sm font-bold tracking-wider text-steel uppercase">
            <span>Views</span>
            <span>/</span>
            <span class="text-ink">{{ activeTabName }}</span>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <span class="inline-flex h-2 w-2 rounded-full bg-sage animate-pulse"></span>
          <span class="text-[10px] font-mono text-steel uppercase tracking-widest hidden sm:inline">Live Firestore Sync Active</span>
        </div>
      </header>

      <!-- Main Contents -->
      <div class="flex-1 p-8 space-y-8 max-w-7xl w-full mx-auto">

        <!-- ==================== DASHBOARD VIEW ==================== -->
        <div v-if="activeTab === 'dashboard'" class="space-y-8 animate-in fade-in duration-300">
          
          <!-- Key Metrics Row -->
          <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            <div class="bg-white border border-steel/15 shadow-xs rounded-xl p-6 flex flex-col justify-between">
              <span class="text-[10px] font-mono font-bold tracking-widest text-steel uppercase">Total Revenue</span>
              <div class="mt-2.5 flex items-baseline gap-2">
                <span class="font-display text-2xl md:text-3xl font-bold text-ink">₹{{ formatNumber(dashboardStats.totalRevenue) }}</span>
              </div>
              <span class="text-[9px] text-steel mt-2 select-none">Lifetime completed sales</span>
            </div>
            
            <div class="bg-white border border-steel/15 shadow-xs rounded-xl p-6 flex flex-col justify-between">
              <span class="text-[10px] font-mono font-bold tracking-widest text-steel uppercase">Completed Orders</span>
              <div class="mt-2.5 flex items-baseline gap-2">
                <span class="font-display text-2xl md:text-3xl font-bold text-ink">{{ dashboardStats.completedOrders }}</span>
              </div>
              <span class="text-[9px] text-steel mt-2 select-none">Total count of successful deliveries</span>
            </div>

            <div class="bg-white border border-steel/15 shadow-xs rounded-xl p-6 flex flex-col justify-between">
              <span class="text-[10px] font-mono font-bold tracking-widest text-steel uppercase">Average Ticket Size</span>
              <div class="mt-2.5 flex items-baseline gap-2">
                <span class="font-display text-2xl md:text-3xl font-bold text-ink">₹{{ formatNumber(dashboardStats.avgOrderVal) }}</span>
              </div>
              <span class="text-[9px] text-steel mt-2 select-none">AOV for completed orders</span>
            </div>

            <div class="bg-white border border-steel/15 shadow-xs rounded-xl p-6 flex flex-col justify-between"
                 :class="{'border-rust/30 bg-rust/5': dashboardStats.lowStockCount > 0}">
              <span class="text-[10px] font-mono font-bold tracking-widest text-steel uppercase"
                    :class="{'text-rust': dashboardStats.lowStockCount > 0}">Stock Warnings</span>
              <div class="mt-2.5 flex items-baseline gap-2">
                <span class="font-display text-2xl md:text-3xl font-bold text-ink"
                      :class="{'text-rust': dashboardStats.lowStockCount > 0}">{{ dashboardStats.lowStockCount }}</span>
              </div>
              <span class="text-[9px] text-steel mt-2">Variants with &le; 5 items in stock</span>
            </div>

          </div>

          <!-- Analysis Details and Warning Bars -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            <!-- Left Side: Recent Sales and Warnings -->
            <div class="lg:col-span-8 space-y-6">
              
              <!-- Recent Orders Ticker -->
              <div class="bg-white border border-steel/15 shadow-xs rounded-xl p-6">
                <h3 class="text-xs font-mono font-bold tracking-widest text-steel uppercase mb-4 text-left">Recent Sales Activity</h3>
                <div v-if="loadingOrders" class="py-12 flex items-center justify-center text-steel/50">
                  <span class="animate-pulse text-xs font-mono font-bold uppercase tracking-wider">Retrieving ledger...</span>
                </div>
                <div v-else-if="orders.length === 0" class="py-12 text-center text-sm text-steel">
                  No orders recorded in Firestore yet.
                </div>
                <div v-else class="divide-y divide-steel/10">
                  <div v-for="ord in orders.slice(0, 5)" :key="ord.id" class="py-3.5 flex items-center justify-between text-xs">
                    <div class="flex flex-col text-left space-y-1">
                      <span class="font-bold text-ink">{{ ord.customerName || 'Anonymous Collector' }}</span>
                      <span class="font-mono text-xxs text-steel select-all">#{{ ord.id }} &middot; {{ formatDate(ord.createdAt) }}</span>
                    </div>
                    <div class="flex items-center gap-6">
                      <span class="font-mono font-bold text-ink">₹{{ formatNumber(ord.totalAmount) }}</span>
                      <span :class="['px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider', getStatusClass(ord.status)]">
                        {{ ord.status }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Low Stock Inventory alert grid -->
              <div class="bg-white border border-steel/15 shadow-xs rounded-xl p-6">
                <h3 class="text-xs font-mono font-bold tracking-widest text-steel uppercase mb-4 text-left">Stock Restock Requests</h3>
                <div v-if="loadingProducts" class="py-12 flex items-center justify-center text-steel/50">
                  <span class="animate-pulse text-xs font-mono font-bold uppercase tracking-wider">Scanning vault...</span>
                </div>
                <div v-else-if="lowStockVariants.length === 0" class="py-8 text-center text-xs text-sage font-mono font-bold uppercase tracking-wider bg-sage/5 border border-sage/10 rounded-lg">
                  ✓ Vault stock optimal. All jewellery items cased and loaded.
                </div>
                <div v-else class="overflow-x-auto">
                  <table class="w-full text-left text-xs">
                    <thead>
                      <tr class="border-b border-steel/15 text-steel font-bold font-mono text-[10px] tracking-wider uppercase">
                        <th class="pb-3.5">Product / Metal</th>
                        <th class="pb-3.5">Size</th>
                        <th class="pb-3.5 font-mono">SKU</th>
                        <th class="pb-3.5 text-right">Available Stock</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-steel/10">
                      <tr v-for="item in lowStockVariants" :key="item.sku" class="hover:bg-bone/40">
                        <td class="py-3 font-semibold text-ink text-left">
                          {{ item.productName }} <span class="text-steel font-normal text-xxs font-mono">({{ item.flavor }})</span>
                        </td>
                        <td class="py-3 text-steel text-left">{{ item.size }}</td>
                        <td class="py-3 text-steel font-mono select-all text-left">{{ item.sku }}</td>
                        <td class="py-3 text-right font-mono font-bold" :class="item.stock === 0 ? 'text-rust' : 'text-amber-600'">
                          {{ item.stock }} {{ item.stock === 0 ? 'OUT' : 'LOW' }}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

            <!-- Right Side: Category share and general overview -->
            <div class="lg:col-span-4 space-y-6">
              
              <!-- Quick Stats -->
              <div class="bg-white border border-steel/15 shadow-xs rounded-xl p-6">
                <h3 class="text-xs font-mono font-bold tracking-widest text-steel uppercase mb-4 text-left">Collection Analysis</h3>
                
                <div v-if="loadingProducts" class="py-12 flex items-center justify-center text-steel/50">
                  <span class="animate-pulse text-xs font-mono font-bold uppercase tracking-wider">Analyzing categories...</span>
                </div>
                <div v-else class="space-y-4">
                  <div v-for="cat in categoryAnalysis" :key="cat.name" class="space-y-1.5 text-xs text-left">
                    <div class="flex items-center justify-between">
                      <span class="font-bold text-ink capitalize">{{ cat.name }}</span>
                      <span class="font-mono text-steel">{{ cat.count }} items ({{ cat.pct }}%)</span>
                    </div>
                    <!-- Custom SVG progress bar -->
                    <div class="w-full bg-bone-dark/60 rounded-full h-1.5 overflow-hidden">
                      <div class="bg-ink rounded-full h-1.5" :style="{ width: cat.pct + '%' }"></div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Database Size summary -->
              <div class="bg-white border border-steel/15 shadow-xs rounded-xl p-6 flex flex-col justify-between space-y-4">
                <h3 class="text-xs font-mono font-bold tracking-widest text-steel uppercase text-left">Jewellery Ledger</h3>
                <div class="grid grid-cols-2 gap-4 text-left">
                  <div class="bg-bone p-3 rounded-lg border border-steel/10">
                    <span class="text-[9px] font-mono text-steel uppercase tracking-widest">Active Products</span>
                    <p class="font-display text-xl font-bold text-ink mt-1">{{ products.length }}</p>
                  </div>
                  <div class="bg-bone p-3 rounded-lg border border-steel/10">
                    <span class="text-[9px] font-mono text-steel uppercase tracking-widest">Active Coupons</span>
                    <p class="font-display text-xl font-bold text-ink mt-1">{{ coupons.length }}</p>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

        <!-- ==================== ORDERS VIEW ==================== -->
        <div v-if="activeTab === 'orders'" class="space-y-6 animate-in fade-in duration-300">
          
          <!-- Filters & Controls Bar -->
          <div class="bg-bone border border-steel/15 rounded-xl p-5 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div class="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <!-- Search query input -->
              <input v-model="orderSearchQuery"
                     type="text" 
                     placeholder="Search client name, ID, or phone..." 
                     class="w-full sm:w-64 bg-white border border-steel/20 rounded-md px-3.5 py-2 text-xs text-ink placeholder:text-steel/50 focus:outline-none focus:border-ink transition-colors font-mono" />
              
              <!-- Filter status dropdown selector -->
              <select v-model="orderFilterStatus" 
                      class="bg-white border border-steel/20 rounded-md px-3.5 py-2 text-xs text-ink focus:outline-none focus:border-ink transition-colors uppercase font-mono font-bold tracking-wider cursor-pointer">
                <option value="all">ALL SHIPMENTS</option>
                <option value="Pending">PENDING</option>
                <option value="Processing">PROCESSING</option>
                <option value="Shipped">SHIPPED</option>
                <option value="Delivered">DELIVERED</option>
                <option value="Cancelled">CANCELLED</option>
              </select>
            </div>
            
            <span class="text-xxs font-mono text-steel uppercase tracking-widest self-end sm:self-center">
              Showing {{ filteredOrders.length }} ledger entries
            </span>
          </div>

          <!-- Orders Data Grid Table -->
          <div class="bg-white border border-steel/15 rounded-xl overflow-hidden shadow-xs">
            <div v-if="loadingOrders" class="py-24 flex flex-col items-center justify-center text-steel/50">
              <span class="animate-pulse text-xs font-mono font-bold uppercase tracking-wider mb-2">Syncing with Firestore ledger...</span>
            </div>
            <div v-else-if="filteredOrders.length === 0" class="py-24 text-center text-sm text-steel">
              No orders found matching search criteria.
            </div>
            <div v-else class="overflow-x-auto">
              <table class="w-full text-left text-xs border-collapse">
                <thead>
                  <tr class="border-b border-steel/15 bg-bone font-mono font-bold text-[10px] text-steel tracking-wider uppercase select-none">
                    <th class="py-4 px-6">Order Reference ID</th>
                    <th class="py-4 px-4">Date</th>
                    <th class="py-4 px-4">Client Name</th>
                    <th class="py-4 px-4">Items</th>
                    <th class="py-4 px-4 text-right">Invoice Value</th>
                    <th class="py-4 px-4 text-center">Status</th>
                    <th class="py-4 px-6 text-center">Operations</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-steel/10">
                  <tr v-for="ord in filteredOrders" :key="ord.id" class="hover:bg-bone/40 transition-colors">
                    <td class="py-4 px-6 font-mono font-bold text-ink select-all">#{{ ord.id }}</td>
                    <td class="py-4 px-4 text-steel font-mono">{{ formatDate(ord.createdAt) }}</td>
                    <td class="py-4 px-4 font-semibold text-ink">{{ ord.customerName }}</td>
                    <td class="py-4 px-4 text-steel">
                      {{ ord.items ? ord.items.length : 0 }} {{ (ord.items && ord.items.length === 1) ? 'item' : 'items' }}
                    </td>
                    <td class="py-4 px-4 text-right font-mono font-bold text-ink">₹{{ formatNumber(ord.totalAmount) }}</td>
                    <td class="py-4 px-4 text-center">
                      <span :class="['px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider inline-block', getStatusClass(ord.status)]">
                        {{ ord.status || 'processing' }}
                      </span>
                    </td>
                    <td class="py-4 px-6 text-center space-x-2 whitespace-nowrap">
                      <button @click="openOrderModal(ord)" 
                              class="text-xxs font-mono font-bold uppercase tracking-widest text-ink bg-bone border border-steel/20 px-3 py-1.5 rounded hover:bg-ink hover:text-white hover:border-ink transition-all cursor-pointer inline-block">
                        Details &rarr;
                      </button>
                      <button v-if="!['delivered', 'cancelled', 'returned'].includes((ord.status || 'processing').toLowerCase())"
                              @click="selectedOrder = ord; quickStatusUpdate('cancelled')"
                              class="text-xxs font-mono font-bold uppercase tracking-widest text-rust border border-rust/35 bg-white px-3 py-1.5 rounded hover:bg-red-50 transition-all cursor-pointer inline-block">
                        Cancel
                      </button>
                      <button v-if="(ord.status || '').toLowerCase() === 'delivered'"
                              @click="selectedOrder = ord; quickStatusUpdate('returned')"
                              class="text-xxs font-mono font-bold uppercase tracking-widest text-steel border border-steel/30 bg-white px-3 py-1.5 rounded hover:bg-secondary transition-all cursor-pointer inline-block">
                        Return
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>

        <!-- ==================== PRODUCTS VIEW ==================== -->
        <div v-if="activeTab === 'products'" class="space-y-6 animate-in fade-in duration-300">
          
          <!-- Filters & Actions Header bar -->
          <div class="bg-bone border border-steel/15 rounded-xl p-5 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div class="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <input v-model="productSearchQuery"
                     type="text" 
                     placeholder="Search product, metal, gemstone..." 
                     class="w-full sm:w-64 bg-white border border-steel/20 rounded-md px-3.5 py-2 text-xs text-ink placeholder:text-steel/50 focus:outline-none focus:border-ink transition-colors font-mono" />
              
              <select v-model="productFilterCategory" 
                      class="bg-white border border-steel/20 rounded-md px-3.5 py-2 text-xs text-ink focus:outline-none focus:border-ink transition-colors uppercase font-mono font-bold tracking-wider cursor-pointer font-semibold">
                <option value="all">ALL COLLECTIONS</option>
                <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
              </select>
            </div>
            
            <button @click="openNewProductModal" 
                    class="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg bg-ink border border-ink px-5 py-2.5 text-xs font-bold text-white hover:bg-opacity-90 transition-all cursor-pointer uppercase tracking-wider font-mono">
              <span>+</span> Add Product
            </button>
          </div>

          <!-- Product Catalog Grid -->
          <div v-if="loadingProducts" class="py-24 flex items-center justify-center text-steel/50 bg-white border border-steel/15 rounded-xl">
            <span class="animate-pulse text-xs font-mono font-bold uppercase tracking-wider font-semibold">Catalog sync in progress...</span>
          </div>
          <div v-else-if="filteredProducts.length === 0" class="py-24 text-center text-sm text-steel bg-white border border-steel/15 rounded-xl">
            No items found matching parameters.
          </div>
          <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div v-for="prod in filteredProducts" :key="prod.id" 
                 class="bg-white border border-steel/15 rounded-xl overflow-hidden hover:border-steel/30 transition-all flex flex-col justify-between shadow-xs">
              
              <!-- Product Image placeholder and header details -->
              <div>
                <div class="h-44 bg-bone/50 flex items-center justify-center border-b border-steel/10 relative group select-none overflow-hidden">
                  <img v-if="prod.image || (prod.images && prod.images.length > 0)" :src="prod.image || prod.images[0]" :alt="prod.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <template v-else>
                    <div class="absolute inset-0 bg-gradient-to-br from-bone-dark/40 to-steel/5 opacity-40" />
                    <span class="font-display text-8xl font-black text-steel/10 leading-none">
                      {{ prod.name.charAt(0) }}
                    </span>
                  </template>
                  <span class="absolute bottom-3 left-3 bg-white/95 border border-steel/15 px-2 py-0.5 rounded text-[9px] font-mono text-steel uppercase tracking-widest shadow-xxs">
                    {{ prod.category }}
                  </span>
                </div>
                
                <div class="p-5 space-y-2 text-left">
                  <div class="space-y-0.5">
                    <span class="text-[9px] font-mono tracking-widest text-steel uppercase font-semibold">{{ prod.brand }}</span>
                    <h3 class="text-sm font-bold text-ink tracking-wide leading-snug">{{ prod.name }}</h3>
                  </div>
                  <p class="text-xxs text-steel leading-relaxed line-clamp-2">
                    {{ prod.description }}
                  </p>
                </div>
              </div>

              <!-- Product variants summary & Actions footer -->
              <div class="p-5 pt-0">
                <div class="border-t border-steel/10 py-3 text-left space-y-1.5 text-xxs font-mono text-steel">
                  <div class="flex justify-between">
                    <span>Base MRP</span>
                    <span class="font-bold text-ink">₹{{ formatNumber(prod.variants[0]?.mrp || 0) }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Discounted Sale</span>
                    <span class="font-bold text-ink">₹{{ formatNumber(prod.variants[0]?.price || 0) }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Total Variants</span>
                    <span class="font-bold text-ink">{{ prod.variants.length }} variant option(s)</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Active Stock</span>
                    <span :class="['font-bold', getGlobalStock(prod) === 0 ? 'text-rust' : 'text-sage']">
                      {{ getGlobalStock(prod) }} units
                    </span>
                  </div>
                </div>

                <div class="flex gap-2 pt-2 border-t border-steel/10">
                  <button @click="openEditProductModal(prod)" 
                          class="flex-1 rounded-md border border-steel/20 hover:border-ink hover:bg-ink hover:text-white text-ink px-3 py-2 text-xs font-bold transition-all uppercase tracking-wider cursor-pointer font-mono">
                    Edit Product
                  </button>
                  <button @click="deleteProduct(prod.id)" 
                          class="rounded-md border border-rust/20 hover:border-rust hover:bg-rust hover:text-white text-rust/80 px-3.5 py-2 text-xs font-bold transition-all cursor-pointer">
                    ✕
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

        <!-- ==================== COUPONS VIEW ==================== -->
        <div v-if="activeTab === 'coupons'" class="space-y-6 animate-in fade-in duration-300">
          
          <!-- Filters & Actions Header bar -->
          <div class="bg-bone border border-steel/15 rounded-xl p-5 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <span class="text-xs font-mono font-bold tracking-widest text-steel uppercase text-left sm:self-center">
              Active Storewide Discount Rules
            </span>
            
            <button @click="openNewCouponModal" 
                    class="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg bg-ink border border-ink px-5 py-2.5 text-xs font-bold text-white hover:bg-opacity-90 transition-all cursor-pointer uppercase tracking-wider font-mono">
              <span>+</span> Create Coupon
            </button>
          </div>

          <!-- Coupons grid list -->
          <div v-if="loadingCoupons" class="py-24 flex items-center justify-center text-steel/50 bg-white border border-steel/15 rounded-xl">
            <span class="animate-pulse text-xs font-mono font-bold uppercase tracking-wider font-semibold">Syncing promotion sheets...</span>
          </div>
          <div v-else-if="coupons.length === 0" class="py-24 text-center text-sm text-steel bg-white border border-steel/15 rounded-xl">
            No active coupons found in database. Create one to enable deals page options.
          </div>
          <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div v-for="coup in coupons" :key="coup.code" 
                 class="bg-white border border-steel/15 rounded-xl p-6 flex flex-col justify-between space-y-6 hover:border-steel/30 transition-all shadow-xs">
              
              <!-- Coupon detail header -->
              <div class="space-y-4 text-left">
                <div class="flex items-center justify-between">
                  <span class="font-mono text-sm font-bold text-ink tracking-widest bg-bone border border-steel/15 px-3.5 py-1.5 rounded-lg select-all">
                    {{ coup.code }}
                  </span>
                  <span :class="['px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider', coup.isActive ? 'bg-sage/15 text-sage' : 'bg-steel/15 text-steel']">
                    {{ coup.isActive ? 'ACTIVE' : 'INACTIVE' }}
                  </span>
                </div>
                
                <div class="space-y-1">
                  <h3 class="font-display text-lg font-bold text-ink">
                    {{ coup.type === 'percentage' ? coup.value + '% Off Subtotal' : 'Flat ₹' + coup.value + ' Off' }}
                  </h3>
                  <p class="text-xxs text-steel leading-relaxed">
                    Min Spend: ₹{{ formatNumber(coup.minOrderValue || 0) }} &middot; Limit: {{ coup.usageLimit }} uses
                  </p>
                </div>
              </div>

              <!-- Coupon control buttons footer -->
              <div class="flex gap-2 border-t border-steel/10 pt-4">
                <button @click="toggleCouponStatus(coup)" 
                        class="flex-1 rounded-md border border-steel/20 hover:border-ink hover:bg-ink hover:text-white text-ink px-3 py-2 text-xs font-bold transition-all uppercase tracking-wider cursor-pointer font-mono">
                  {{ coup.isActive ? 'Deactivate' : 'Activate' }}
                </button>
                <button @click="deleteCoupon(coup.code)" 
                        class="rounded-md border border-rust/20 hover:border-rust hover:bg-rust hover:text-white text-rust/80 px-3.5 py-2 text-xs font-bold transition-all cursor-pointer">
                  ✕
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>

    </main>

    <!-- ==================== DIALOGS & OVERLAYS ==================== -->

    <!-- ORDER DETAIL DIALOG MODAL -->
    <div v-if="selectedOrder" class="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div class="bg-white border border-steel/25 rounded-xl w-full max-w-2xl overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-200 text-ink">
        
        <header class="p-6 border-b border-steel/15 flex items-center justify-between bg-bone">
          <div class="text-left">
            <h3 class="text-sm font-mono font-bold text-ink">Order Details #{{ selectedOrder.id }}</h3>
            <p class="text-xxs font-mono text-steel uppercase mt-0.5 font-semibold">Recorded: {{ formatDate(selectedOrder.createdAt) }}</p>
          </div>
          <button @click="selectedOrder = null" class="p-1 text-steel hover:text-ink text-base transition-colors cursor-pointer font-bold">✕</button>
        </header>
        
        <div class="flex-1 p-6 space-y-6 overflow-y-auto max-h-[70vh] text-left">
          <!-- Customer Address Card -->
          <div class="bg-bone border border-steel/15 rounded-lg p-4 space-y-2 text-xs">
            <h4 class="font-bold text-ink uppercase tracking-wider font-mono text-[10px] text-steel">Client Profile & Address</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="space-y-0.5">
                <p><strong class="text-ink">Name:</strong> {{ selectedOrder.customerName }}</p>
                <p><strong class="text-ink">Email:</strong> {{ selectedOrder.customerEmail }}</p>
                <p><strong class="text-ink">Phone:</strong> {{ selectedOrder.phone || 'N/A' }}</p>
              </div>
              <div class="space-y-0.5">
                <p class="text-steel font-semibold">Shipping Address:</p>
                <p v-if="selectedOrder.shippingAddress" class="text-steel leading-relaxed font-medium">
                  {{ selectedOrder.shippingAddress.line1 }}<br>
                  <span v-if="selectedOrder.shippingAddress.line2">{{ selectedOrder.shippingAddress.line2 }}<br></span>
                  {{ selectedOrder.shippingAddress.city }}, {{ selectedOrder.shippingAddress.state }} &middot; {{ selectedOrder.shippingAddress.pincode }}
                </p>
                <p v-else class="text-steel italic">No address provided</p>
              </div>
            </div>
          </div>

          <!-- Items Ordered Grid -->
          <div class="space-y-3">
            <h4 class="font-bold text-ink uppercase tracking-wider font-mono text-[10px] text-steel">Items Invoice Details</h4>
            <div class="border border-steel/15 rounded-lg overflow-hidden divide-y divide-steel/10 text-xs bg-bone/35">
              <div v-for="item in selectedOrder.items" :key="item.sku" class="p-3.5 flex items-center justify-between">
                <div class="space-y-0.5">
                  <span class="font-bold text-ink">{{ item.name }}</span>
                  <p class="text-[10px] text-steel font-mono">
                    Metal/Style: {{ item.flavor }} &middot; Size: {{ item.size }} &middot; Qty: {{ item.quantity }} &middot; SKU: {{ item.sku }}
                  </p>
                </div>
                <span class="font-mono font-bold text-ink">₹{{ formatNumber(item.price * item.quantity) }}</span>
              </div>
            </div>
          </div>

          <!-- Calculations summary details -->
          <div class="border-t border-steel/15 pt-4 flex flex-col md:flex-row justify-between gap-6">
            <!-- Left: Tracking status controls -->
            <div class="space-y-2">
              <span class="text-[10px] font-mono font-bold text-steel uppercase">Logistics Status Update</span>
              <div class="flex flex-wrap gap-2">
                <select v-model="statusUpdateVal" 
                        class="bg-white border border-steel/20 rounded-md px-3.5 py-2 text-xs text-ink focus:outline-none focus:border-ink transition-colors font-mono font-semibold tracking-wide uppercase cursor-pointer">
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                  <option value="returned">Returned</option>
                </select>
                <button @click="updateOrderStatus" 
                        class="px-4 py-2 bg-ink text-white hover:bg-black text-xs font-bold rounded uppercase tracking-wider transition-colors cursor-pointer font-mono">
                  Sync Status
                </button>

                <!-- Direct Cancel button inside dashboard modal -->
                <button v-if="!['delivered', 'cancelled', 'returned'].includes((selectedOrder.status || 'processing').toLowerCase())"
                        @click="quickStatusUpdate('cancelled')"
                        class="px-4 py-2 border border-rust text-rust hover:bg-red-50 text-xs font-bold rounded uppercase tracking-wider transition-colors cursor-pointer font-mono">
                  Cancel Order
                </button>

                <!-- Direct Return button inside dashboard modal -->
                <button v-if="(selectedOrder.status || '').toLowerCase() === 'delivered'"
                        @click="quickStatusUpdate('returned')"
                        class="px-4 py-2 border border-steel text-steel hover:bg-secondary text-xs font-bold rounded uppercase tracking-wider transition-colors cursor-pointer font-mono">
                  Mark Returned
                </button>
              </div>
            </div>
            
            <!-- Right: Calculations totals -->
            <div class="w-full md:w-64 space-y-2 text-xs font-mono text-steel text-right border border-steel/15 p-4 rounded-lg bg-bone/30">
              <div class="flex justify-between">
                <span>Subtotal</span>
                <span class="text-ink">₹{{ formatNumber(selectedOrder.subtotal || selectedOrder.totalAmount) }}</span>
              </div>
              <div class="flex justify-between" v-if="selectedOrder.appliedDiscount">
                <span>Coupon Applied</span>
                <span class="text-rust">-₹{{ formatNumber(selectedOrder.appliedDiscount) }}</span>
              </div>
              <div class="flex justify-between border-t border-steel/15 pt-2 text-sm font-bold text-ink">
                <span>Total Amount</span>
                <span>₹{{ formatNumber(selectedOrder.totalAmount) }}</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>

    <!-- PRODUCT CRUD DIALOG MODAL -->
    <div v-if="productForm" class="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div class="bg-white border border-steel/25 rounded-xl w-full max-w-3xl overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-200 text-ink">
        
        <header class="p-6 border-b border-steel/15 flex items-center justify-between bg-bone">
          <h3 class="text-sm font-mono font-bold text-ink uppercase tracking-wider">
            {{ productForm.id ? 'Edit Product Detail' : 'Create Jewelry Product' }}
          </h3>
          <button @click="productForm = null" class="p-1 text-steel hover:text-ink text-base transition-colors cursor-pointer font-bold">✕</button>
        </header>

        <div class="flex-1 p-6 space-y-6 overflow-y-auto max-h-[75vh] text-xs text-left">
          
          <!-- Basic fields -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="space-y-1.5">
              <label class="font-mono font-bold text-[10px] text-steel uppercase">Product Name</label>
              <input v-model="productForm.name" type="text" placeholder="e.g. Aurum Solitaire Ring" required
                     class="w-full bg-white border border-steel/20 rounded px-3 py-2 text-ink placeholder:text-steel/40 focus:outline-none focus:border-ink transition-colors font-sans" />
            </div>
            <div class="space-y-1.5">
              <label class="font-mono font-bold text-[10px] text-steel uppercase">Brand</label>
              <input v-model="productForm.brand" type="text" placeholder="e.g. Aurum" required
                     class="w-full bg-white border border-steel/20 rounded px-3 py-2 text-ink placeholder:text-steel/40 focus:outline-none focus:border-ink transition-colors font-sans" />
            </div>
            <div class="space-y-1.5">
              <label class="font-mono font-bold text-[10px] text-steel uppercase">Collection / Category</label>
              <select v-model="productForm.category" 
                      class="w-full bg-white border border-steel/20 rounded px-3 py-2 text-ink focus:outline-none focus:border-ink transition-colors uppercase font-mono font-bold tracking-wider cursor-pointer font-semibold">
                <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="md:col-span-2 space-y-1.5">
              <label class="font-mono font-bold text-[10px] text-steel uppercase">Featured tags / Badge</label>
              <input v-model="productForm.benefitTag" type="text" placeholder="e.g. Platinum, IGI Certified"
                     class="w-full bg-white border border-steel/20 rounded px-3 py-2 text-ink placeholder:text-steel/40 focus:outline-none focus:border-ink transition-colors font-sans" />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="space-y-1.5">
              <label class="font-mono font-bold text-[10px] text-steel uppercase">Heritage description</label>
              <textarea v-model="productForm.description" rows="3" placeholder="Brief history and design vision..."
                        class="w-full bg-white border border-steel/20 rounded px-3 py-2 text-ink placeholder:text-steel/40 focus:outline-none focus:border-ink transition-colors font-sans"></textarea>
            </div>
            <div class="space-y-1.5">
              <label class="font-mono font-bold text-[10px] text-steel uppercase">Care & Maintenance Instructions</label>
              <textarea v-model="productForm.howToUse" rows="3" placeholder="Care instructions, cleaning, storing details..."
                        class="w-full bg-white border border-steel/20 rounded px-3 py-2 text-ink placeholder:text-steel/40 focus:outline-none focus:border-ink transition-colors font-sans"></textarea>
            </div>
          </div>

          <!-- Jewellery Specifications section (semantically mapped facts) -->
          <div class="border-t border-steel/15 pt-4 space-y-3">
            <h4 class="font-bold text-ink uppercase tracking-wider font-mono text-[10px] text-steel">Jewellery Specifications</h4>
            <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              <div class="space-y-1">
                <label class="font-mono font-bold text-[9px] text-steel uppercase">Metal Type</label>
                <input v-model="productForm.nutrition.servingSize" type="text" placeholder="18K Yellow Gold"
                       class="w-full bg-white border border-steel/20 rounded px-2.5 py-1.5 text-ink focus:outline-none focus:border-ink transition-colors font-sans" />
              </div>
              <div class="space-y-1">
                <label class="font-mono font-bold text-[9px] text-steel uppercase">Purity/Karat</label>
                <input v-model="productForm.nutrition.servingsPerContainer" type="text" placeholder="18K"
                       class="w-full bg-white border border-steel/20 rounded px-2.5 py-1.5 text-ink focus:outline-none focus:border-ink transition-colors font-sans" />
              </div>
              <div class="space-y-1">
                <label class="font-mono font-bold text-[9px] text-steel uppercase">Gemstone</label>
                <input v-model="productForm.nutrition.protein" type="text" placeholder="0.50 ct Certified Diamond"
                       class="w-full bg-white border border-steel/20 rounded px-2.5 py-1.5 text-ink focus:outline-none focus:border-ink transition-colors font-sans" />
              </div>
              <div class="space-y-1">
                <label class="font-mono font-bold text-[9px] text-steel uppercase">Setting Style</label>
                <input v-model="productForm.nutrition.calories" type="text" placeholder="Prong Setting"
                       class="w-full bg-white border border-steel/20 rounded px-2.5 py-1.5 text-ink focus:outline-none focus:border-ink transition-colors font-sans" />
              </div>
              <div class="space-y-1">
                <label class="font-mono font-bold text-[9px] text-steel uppercase">Weight</label>
                <input v-model="productForm.nutrition.carbs" type="text" placeholder="4.2 grams"
                       class="w-full bg-white border border-steel/20 rounded px-2.5 py-1.5 text-ink focus:outline-none focus:border-ink transition-colors font-sans" />
              </div>
              <div class="space-y-1">
                <label class="font-mono font-bold text-[9px] text-steel uppercase">Certification</label>
                <input v-model="productForm.nutrition.fat" type="text" placeholder="BIS Hallmarked"
                       class="w-full bg-white border border-steel/20 rounded px-2.5 py-1.5 text-ink focus:outline-none focus:border-ink transition-colors font-sans" />
              </div>
            </div>
          </div>

          <!-- Product Images Matrix Section -->
          <div class="border-t border-steel/15 pt-4 space-y-4">
            <div class="flex items-center justify-between">
              <h4 class="font-bold text-ink uppercase tracking-wider font-mono text-[10px] text-steel">Product Images Matrix (URLs)</h4>
              <button @click="addProductImageRow" type="button"
                      class="px-3 py-1 rounded bg-bone border border-steel/15 text-xxs font-mono font-bold uppercase tracking-wider text-ink hover:border-steel/30 hover:bg-bone-dark transition-all cursor-pointer">
                + Add Image URL
              </button>
            </div>
            
            <div class="space-y-2">
              <div v-for="(img, idx) in productForm.images" :key="idx" class="flex gap-2 items-center">
                <input v-model="productForm.images[idx]" type="text" placeholder="https://images.unsplash.com/..." required
                       class="flex-1 bg-white border border-steel/20 rounded px-2.5 py-1.5 text-ink focus:outline-none focus:border-ink font-mono" />
                <button v-if="productForm.images.length > 1" @click="removeProductImageRow(idx)" type="button"
                        class="text-xxs font-mono font-bold uppercase tracking-widest text-rust border border-rust/35 bg-white px-3.5 py-1.5 rounded hover:bg-red-50 transition-all cursor-pointer">
                  ✕ Remove
                </button>
              </div>
            </div>
          </div>

          <!-- Product Variants selector list (strap colors / sizes details) -->
          <div class="border-t border-steel/15 pt-4 space-y-4">
            <div class="flex items-center justify-between">
              <h4 class="font-bold text-ink uppercase tracking-wider font-mono text-[10px] text-steel">Metal Styles & Sizes Variants Matrix</h4>
              <button @click="addProductVariantRow" 
                      class="px-3 py-1 rounded bg-bone border border-steel/15 text-xxs font-mono font-bold uppercase tracking-wider text-ink hover:border-steel/30 hover:bg-bone-dark transition-all cursor-pointer">
                + Add Variant Style
              </button>
            </div>
            
            <div class="space-y-3.5">
              <div v-for="(v, index) in productForm.variants" :key="index" 
                   class="bg-bone border border-steel/10 rounded-lg p-4 space-y-3 relative">
                
                <button v-if="productForm.variants.length > 1"
                        @click="removeProductVariantRow(index)"
                        class="absolute top-3 right-3 text-rust hover:underline text-xxs font-bold cursor-pointer">
                  Remove Option
                </button>
                
                <span class="font-mono text-[9px] font-bold text-steel uppercase tracking-widest leading-none">Option #{{ index + 1 }}</span>
                
                <div class="grid grid-cols-2 sm:grid-cols-6 gap-3">
                  <div class="space-y-1">
                    <label class="font-mono font-bold text-[9px] text-steel/70 uppercase">Metal/Stone Style</label>
                    <input v-model="v.flavor" type="text" placeholder="18K Gold / Diamond" required
                           class="w-full bg-white border border-steel/20 rounded px-2.5 py-1 text-ink focus:outline-none focus:border-ink transition-colors font-sans" />
                  </div>
                  <div class="space-y-1">
                    <label class="font-mono font-bold text-[9px] text-steel/70 uppercase">Size</label>
                    <input v-model="v.size" type="text" placeholder="Size 7" required
                           class="w-full bg-white border border-steel/20 rounded px-2.5 py-1 text-ink focus:outline-none focus:border-ink transition-colors font-sans" />
                  </div>
                  <div class="space-y-1">
                    <label class="font-mono font-bold text-[9px] text-steel/70 uppercase">SKU</label>
                    <input v-model="v.sku" type="text" placeholder="J1-PLT-6" required
                           class="w-full bg-white border border-steel/20 rounded px-2.5 py-1 text-ink focus:outline-none focus:border-ink transition-colors font-mono" />
                  </div>
                  <div class="space-y-1">
                    <label class="font-mono font-bold text-[9px] text-steel/70 uppercase">MRP Price</label>
                    <input v-model.number="v.mrp" type="number" placeholder="8999" required
                           class="w-full bg-white border border-steel/20 rounded px-2.5 py-1 text-ink focus:outline-none focus:border-ink transition-colors font-mono" />
                  </div>
                  <div class="space-y-1">
                    <label class="font-mono font-bold text-[9px] text-steel/70 uppercase">Sale Price</label>
                    <input v-model.number="v.price" type="number" placeholder="6999" required
                           class="w-full bg-white border border-steel/20 rounded px-2.5 py-1 text-ink focus:outline-none focus:border-ink transition-colors font-mono" />
                  </div>
                  <div class="space-y-1">
                    <label class="font-mono font-bold text-[9px] text-steel/70 uppercase">Stock units</label>
                    <input v-model.number="v.stock" type="number" placeholder="10" required
                           class="w-full bg-white border border-steel/20 rounded px-2.5 py-1 text-ink focus:outline-none focus:border-ink transition-colors font-mono" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Bottom CTA action buttons -->
          <div class="border-t border-steel/15 pt-5 flex justify-end gap-3">
            <button @click="productForm = null" 
                    class="px-5 py-2.5 rounded-lg border border-steel/20 text-ink hover:border-black transition-all cursor-pointer font-bold uppercase tracking-wider">
              Cancel
            </button>
            <button @click="saveProduct" 
                    class="px-6 py-2.5 rounded-lg bg-ink border border-ink text-white hover:bg-black hover:border-black transition-all cursor-pointer font-bold uppercase tracking-wider">
              Save changes
            </button>
          </div>

        </div>

      </div>
    </div>

    <!-- COUPON CREATOR DIALOG MODAL -->
    <div v-if="couponForm" class="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div class="bg-white border border-steel/25 rounded-xl w-full max-w-md overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-200 text-ink">
        
        <header class="p-5 border-b border-steel/15 flex items-center justify-between bg-bone">
          <h3 class="text-sm font-mono font-bold text-ink uppercase tracking-wider">Create storewide discount</h3>
          <button @click="couponForm = null" class="p-1 text-steel hover:text-ink text-base transition-colors cursor-pointer font-bold">✕</button>
        </header>

        <div class="p-5 space-y-4 text-xs text-left">
          
          <div class="space-y-1">
            <label class="font-mono font-bold text-[10px] text-steel uppercase">Coupon Code</label>
            <input v-model="couponForm.code" type="text" placeholder="e.g. WELCOME10" required
                   class="w-full bg-white border border-steel/20 rounded px-3 py-2 text-ink placeholder:text-steel/40 focus:outline-none focus:border-ink uppercase font-mono transition-colors" />
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-mono font-bold text-[10px] text-steel uppercase">Type</label>
              <select v-model="couponForm.type" 
                      class="w-full bg-white border border-steel/20 rounded px-3 py-2 text-ink focus:outline-none focus:border-ink uppercase font-mono font-bold tracking-wider cursor-pointer font-semibold">
                <option value="percentage">Percentage (%)</option>
                <option value="flat">Flat value (₹)</option>
              </select>
            </div>
            <div class="space-y-1">
              <label class="font-mono font-bold text-[10px] text-steel uppercase">Discount Value</label>
              <input v-model.number="couponForm.value" type="number" placeholder="e.g. 10" required
                     class="w-full bg-white border border-steel/20 rounded px-3 py-2 text-ink placeholder:text-steel/40 focus:outline-none focus:border-ink transition-colors font-mono" />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="font-mono font-bold text-[10px] text-steel uppercase">Min Subtotal Limit</label>
              <input v-model.number="couponForm.minOrderValue" type="number" placeholder="e.g. 1999" required
                     class="w-full bg-white border border-steel/20 rounded px-3 py-2 text-ink placeholder:text-steel/40 focus:outline-none focus:border-ink transition-colors font-mono" />
            </div>
            <div class="space-y-1">
              <label class="font-mono font-bold text-[10px] text-steel uppercase">Max Discount cap</label>
              <input v-model.number="couponForm.maxDiscount" type="number" placeholder="e.g. 500"
                     class="w-full bg-white border border-steel/20 rounded px-3 py-2 text-ink placeholder:text-steel/40 focus:outline-none focus:border-ink transition-colors font-mono" />
            </div>
          </div>

          <div class="space-y-1">
            <label class="font-mono font-bold text-[10px] text-steel uppercase">Max Total usage</label>
            <input v-model.number="couponForm.usageLimit" type="number" placeholder="e.g. 500" required
                   class="w-full bg-white border border-steel/20 rounded px-3 py-2 text-ink placeholder:text-steel/40 focus:outline-none focus:border-ink transition-colors font-mono" />
          </div>

          <div class="flex items-center gap-2 pt-2 select-none">
            <input v-model="couponForm.isActive" type="checkbox" id="isActive" class="rounded border-steel/20 bg-white text-ink cursor-pointer" />
            <label for="isActive" class="font-semibold text-ink cursor-pointer">Activate coupon immediately</label>
          </div>

          <div class="border-t border-steel/15 pt-4 flex justify-end gap-3">
            <button @click="couponForm = null" 
                    class="px-4 py-2.5 rounded border border-steel/20 text-ink hover:border-black transition-all cursor-pointer font-bold uppercase tracking-wider font-mono">
              Cancel
            </button>
            <button @click="saveCoupon" 
                    class="px-5 py-2.5 rounded bg-ink border border-ink text-white hover:bg-black hover:border-black transition-all cursor-pointer font-bold uppercase tracking-wider font-mono">
              Save
            </button>
          </div>

        </div>

      </div>
    </div>

  </div>
</template>

<script>
import { ref, computed } from 'vue';
import { initializeApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  onSnapshot, 
  query, 
  orderBy, 
  doc, 
  setDoc, 
  deleteDoc, 
  updateDoc,
  Timestamp 
} from 'firebase/firestore';

export default {
  name: 'App',
  setup() {
    const isMobileMenuOpen = ref(false);
    
    // Toast state
    const toasts = ref([]);
    let toastCounter = 0;
    
    const triggerToast = (message, type = 'success') => {
      const id = ++toastCounter;
      toasts.value.push({ id, message, type });
      setTimeout(() => {
        toasts.value = toasts.value.filter(t => t.id !== id);
      }, 3500);
    };

    // Initialize Firebase Client
    const firebaseConfig = {
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID
    };

    let db;
    try {
      const app = initializeApp(firebaseConfig);
      db = getFirestore(app);
    } catch (error) {
      console.error("Firebase startup crash: ", error);
      triggerToast("Vite environment credentials missing! Please configure .env file.", "error");
    }

    // Navigation configuration
    const tabs = [
      { id: 'dashboard', name: 'Dashboard', symbol: '▩' },
      { id: 'orders', name: 'Orders Ledger', symbol: '▤' },
      { id: 'products', name: 'Jewelry Vault', symbol: '💎' },
      { id: 'coupons', name: 'Discount Rules', symbol: '🏷' }
    ];
    const activeTab = ref('dashboard');
    const activeTabName = computed(() => {
      const t = tabs.find(tb => tb.id === activeTab.value);
      return t ? t.name : 'Unknown';
    });

    // Collection states
    const orders = ref([]);
    const products = ref([]);
    const coupons = ref([]);
    const categories = ref([
      { id: "classic", name: "Classic" },
      { id: "chronograph", name: "Chronograph" },
      { id: "automatic", name: "Automatic" },
      { id: "minimalist", name: "Minimalist" },
      { id: "diver", name: "Diver" }
    ]);

    // Loading states
    const loadingOrders = ref(true);
    const loadingProducts = ref(true);
    const loadingCoupons = ref(true);

    // Filters and searches
    const orderSearchQuery = ref('');
    const orderFilterStatus = ref('all');
    const productSearchQuery = ref('');
    const productFilterCategory = ref('all');

    // Modals states
    const selectedOrder = ref(null);
    const statusUpdateVal = ref('Pending');
    const productForm = ref(null);
    const couponForm = ref(null);

    // Start Live Database Sync Listeners
    if (db) {
      // 1. Live Orders sync
      const ordersQuery = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
      onSnapshot(ordersQuery, (snap) => {
        const list = [];
        snap.forEach((doc) => {
          const data = doc.data();
          list.push({
            id: doc.id,
            ...data,
            createdAt: data.createdAt?.seconds ? new Date(data.createdAt.seconds * 1000) : new Date(),
          });
        });
        orders.value = list;
        loadingOrders.value = false;
      }, (err) => {
        console.error(err);
        triggerToast("Failed to fetch orders.", "error");
      });

      // 2. Live Products sync
      const productsQuery = query(collection(db, 'products'), orderBy('name', 'asc'));
      onSnapshot(productsQuery, (snap) => {
        const list = [];
        snap.forEach((doc) => {
          list.push({
            id: doc.id,
            ...doc.data()
          });
        });
        products.value = list;
        loadingProducts.value = false;
      }, (err) => {
        console.error(err);
        triggerToast("Failed to fetch jewelry vault.", "error");
      });

      // 3. Live Coupons sync
      const couponsQuery = query(collection(db, 'coupons'), orderBy('code', 'asc'));
      onSnapshot(couponsQuery, (snap) => {
        const list = [];
        snap.forEach((doc) => {
          const data = doc.data();
          list.push({
            ...data,
            expiresAt: data.expiresAt?.seconds ? new Date(data.expiresAt.seconds * 1000) : null
          });
        });
        coupons.value = list;
        loadingCoupons.value = false;
      }, (err) => {
        console.error(err);
        triggerToast("Failed to fetch coupons.", "error");
      });
    }

    // Aggregate dashboard values
    const dashboardStats = computed(() => {
      const completed = orders.value.filter(o => {
        const s = (o.status || '').toLowerCase();
        return s === 'delivered' || s === 'shipped';
      });
      const revenue = completed.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
      
      let stockAlerts = 0;
      products.value.forEach(p => {
        if (p.variants) {
          p.variants.forEach(v => {
            if (v.stock <= 5) stockAlerts++;
          });
        }
      });

      return {
        totalRevenue: revenue,
        completedOrders: completed.length,
        avgOrderVal: completed.length > 0 ? Math.round(revenue / completed.length) : 0,
        lowStockCount: stockAlerts
      };
    });

    const lowStockVariants = computed(() => {
      const list = [];
      products.value.forEach(p => {
        if (p.variants) {
          p.variants.forEach(v => {
            if (v.stock <= 5) {
              list.push({
                productName: p.name,
                flavor: v.flavor,
                size: v.size,
                sku: v.sku,
                stock: v.stock
              });
            }
          });
        }
      });
      return list.sort((a, b) => a.stock - b.stock);
    });

    const categoryAnalysis = computed(() => {
      if (products.value.length === 0) return [];
      const counts = {};
      products.value.forEach(p => {
        const cat = p.category || 'other';
        counts[cat] = (counts[cat] || 0) + 1;
      });
      
      return Object.keys(counts).map(key => {
        const count = counts[key];
        const pct = Math.round((count / products.value.length) * 100);
        return { name: key, count, pct };
      }).sort((a, b) => b.count - a.count);
    });

    // Filtering lists
    const filteredOrders = computed(() => {
      let list = orders.value;
      if (orderFilterStatus.value !== 'all') {
        list = list.filter(o => o.status === orderFilterStatus.value);
      }
      if (orderSearchQuery.value.trim() !== '') {
        const q = orderSearchQuery.value.toLowerCase().trim();
        list = list.filter(o => 
          o.id.toLowerCase().includes(q) ||
          (o.customerName && o.customerName.toLowerCase().includes(q)) ||
          (o.customerEmail && o.customerEmail.toLowerCase().includes(q))
        );
      }
      return list;
    });

    const filteredProducts = computed(() => {
      let list = products.value;
      if (productFilterCategory.value !== 'all') {
        list = list.filter(p => p.category === productFilterCategory.value);
      }
      if (productSearchQuery.value.trim() !== '') {
        const q = productSearchQuery.value.toLowerCase().trim();
        list = list.filter(p => 
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          (p.variants && p.variants.some(v => v.flavor.toLowerCase().includes(q) || v.sku.toLowerCase().includes(q)))
        );
      }
      return list;
    });

    const getGlobalStock = (prod) => {
      if (!prod.variants) return 0;
      return prod.variants.reduce((sum, v) => sum + (v.stock || 0), 0);
    };

    // Actions Order details
    const openOrderModal = (ord) => {
      selectedOrder.value = ord;
      statusUpdateVal.value = (ord.status || 'pending').toLowerCase();
    };

    const updateOrderStatus = async () => {
      if (!selectedOrder.value || !db) return;
      try {
        const oDoc = doc(db, 'orders', selectedOrder.value.id);
        await updateDoc(oDoc, { status: statusUpdateVal.value });
        triggerToast(`Order status updated to "${statusUpdateVal.value}"`);
        selectedOrder.value = null;
      } catch (e) {
        console.error(e);
        triggerToast("Failed to update status", "error");
      }
    };

    const quickStatusUpdate = async (newStatus) => {
      if (!selectedOrder.value || !db) return;
      if (!confirm(`Are you sure you want to update order status to ${newStatus.toUpperCase()}?`)) return;
      try {
        const oDoc = doc(db, 'orders', selectedOrder.value.id);
        await updateDoc(oDoc, { status: newStatus });
        triggerToast(`Order status updated to "${newStatus.toUpperCase()}"`);
        selectedOrder.value.status = newStatus;
        statusUpdateVal.value = newStatus;
      } catch (e) {
        console.error(e);
        triggerToast("Failed to update status", "error");
      }
    };

    // Actions Coupon CRUD
    const openNewCouponModal = () => {
      couponForm.value = {
        code: '',
        type: 'percentage',
        value: 5,
        minOrderValue: 999,
        maxDiscount: 500,
        usageLimit: 1000,
        usedCount: 0,
        isActive: true,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      };
    };

    const saveCoupon = async () => {
      if (!couponForm.value.code.trim() || !db) {
        triggerToast("Coupon code string is required", "error");
        return;
      }
      const cleanCode = couponForm.value.code.trim().toUpperCase();
      try {
        const payload = {
          ...couponForm.value,
          code: cleanCode,
          expiresAt: Timestamp.fromDate(new Date(couponForm.value.expiresAt))
        };
        await setDoc(doc(db, 'coupons', cleanCode), payload);
        triggerToast(`Coupon "${cleanCode}" saved successfully`);
        couponForm.value = null;
      } catch (e) {
        console.error(e);
        triggerToast("Failed to save coupon", "error");
      }
    };

    const toggleCouponStatus = async (coup) => {
      if (!db) return;
      try {
        await updateDoc(doc(db, 'coupons', coup.code), {
          isActive: !coup.isActive
        });
        triggerToast(`Coupon ${coup.code} ${!coup.isActive ? 'activated' : 'deactivated'}`);
      } catch (e) {
        console.error(e);
        triggerToast("Failed to toggle coupon status", "error");
      }
    };

    const deleteCoupon = async (code) => {
      if (!confirm(`Delete coupon "${code}"?`) || !db) return;
      try {
        await deleteDoc(doc(db, 'coupons', code));
        triggerToast(`Coupon "${code}" deleted`);
      } catch (e) {
        console.error(e);
        triggerToast("Failed to delete coupon", "error");
      }
    };

    // Actions Product CRUD
    const openNewProductModal = () => {
      productForm.value = {
        id: '',
        name: '',
        brand: 'Aurum',
        category: 'rings',
        image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800',
        images: ['https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800'],
        description: '',
        howToUse: '',
        benefitTag: 'Lifetime Exchange',
        rating: 5,
        reviewCount: 1,
        nutrition: {
          servingSize: '18K Yellow Gold',
          servingsPerContainer: 18,
          protein: '0.50 ct Certified Diamond',
          calories: 'Prong Setting',
          carbs: '4.2 grams',
          fat: 'BIS Hallmarked'
        },
        variants: [
          { flavor: 'Yellow Gold / Diamond', size: 'Size 7', sku: 'J-NEW-01', price: 29900, mrp: 35000, stock: 10 }
        ]
      };
    };

    const openEditProductModal = (prod) => {
      productForm.value = JSON.parse(JSON.stringify(prod));
      if (!productForm.value.nutrition) {
        productForm.value.nutrition = {
          servingSize: '18K Yellow Gold',
          servingsPerContainer: 18,
          protein: '0.50 ct Certified Diamond',
          calories: 'Prong Setting',
          carbs: '4.2 grams',
          fat: 'BIS Hallmarked'
        };
      }
      if (!productForm.value.variants || productForm.value.variants.length === 0) {
        productForm.value.variants = [
          { flavor: 'Yellow Gold / Diamond', size: 'Size 7', sku: 'J-NEW-01', price: 29900, mrp: 35000, stock: 10 }
        ];
      }
      if (!productForm.value.images || productForm.value.images.length === 0) {
        productForm.value.images = productForm.value.image ? [productForm.value.image] : [''];
      }
    };

    const addProductImageRow = () => {
      if (!productForm.value.images) {
        productForm.value.images = [];
      }
      productForm.value.images.push('');
    };

    const removeProductImageRow = (index) => {
      productForm.value.images.splice(index, 1);
    };

    const addProductVariantRow = () => {
      productForm.value.variants.push({
        flavor: 'Stainless Mesh',
        size: '40mm Case',
        sku: `CH-SKU-${productForm.value.variants.length + 1}`,
        price: 9999,
        mrp: 12999,
        stock: 10
      });
    };

    const removeProductVariantRow = (index) => {
      productForm.value.variants.splice(index, 1);
    };

    const saveProduct = async () => {
      if (!productForm.value.name.trim() || !db) {
        triggerToast("Product name is required", "error");
        return;
      }
      if (!productForm.value.images || productForm.value.images.length === 0 || productForm.value.images.some(img => !img.trim())) {
        triggerToast("All image URLs must be filled, or remove empty fields", "error");
        return;
      }
      if (productForm.value.variants.some(v => !v.flavor.trim() || !v.size.trim() || !v.sku.trim())) {
        triggerToast("All variants require style descriptions, sizes, and SKU codes", "error");
        return;
      }

      try {
        let pDoc = null;
        let newId = productForm.value.id;
        
        if (newId) {
          pDoc = doc(db, 'products', newId);
        } else {
          pDoc = doc(collection(db, 'products'));
          newId = pDoc.id;
        }

        const payload = {
          id: newId,
          name: productForm.value.name.trim(),
          brand: productForm.value.brand.trim(),
          category: productForm.value.category,
          images: productForm.value.images.map(img => img.trim()).filter(Boolean),
          image: productForm.value.images[0]?.trim() || '',
          description: productForm.value.description.trim(),
          howToUse: productForm.value.howToUse.trim(),
          benefitTag: productForm.value.benefitTag.trim(),
          rating: Number(productForm.value.rating || 5),
          reviewCount: Number(productForm.value.reviewCount || 1),
          nutrition: productForm.value.nutrition,
          variants: productForm.value.variants.map(v => ({
            flavor: v.flavor.trim(),
            size: v.size.trim(),
            sku: v.sku.trim().toUpperCase(),
            price: Number(v.price),
            mrp: Number(v.mrp),
            stock: Number(v.stock)
          }))
        };

        await setDoc(pDoc, payload);
        triggerToast(`Jewelry Product "${payload.name}" saved successfully`);
        productForm.value = null;
      } catch (e) {
        console.error(e);
        triggerToast("Failed to save product", "error");
      }
    };

    const deleteProduct = async (id) => {
      if (!confirm("Delete this jewelry product?") || !db) return;
      try {
        await deleteDoc(doc(db, 'products', id));
        triggerToast("Product deleted successfully");
      } catch (error) {
        console.error(error);
        triggerToast("Failed to delete jewelry product", "error");
      }
    };

    // Helper utilities
    const formatNumber = (num) => {
      if (isNaN(num)) return '0';
      return Number(num).toLocaleString('en-IN');
    };

    const formatDate = (dateObj) => {
      if (!dateObj) return 'N/A';
      const d = new Date(dateObj);
      return d.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    };

    const getStatusClass = (status) => {
      const s = (status || 'pending').toLowerCase();
      switch (s) {
        case 'pending': return 'bg-amber-500/10 text-amber-600 border border-amber-500/15';
        case 'processing': return 'bg-sky-500/10 text-sky-600 border border-sky-500/15';
        case 'shipped': return 'bg-purple-500/10 text-purple-600 border border-purple-500/15';
        case 'delivered': return 'bg-sage/20 text-sage border border-sage/30';
        case 'cancelled': return 'bg-rust/10 text-rust border border-rust/20';
        case 'returned': return 'bg-orange-500/10 text-orange-600 border border-orange-500/15';
        default: return 'bg-steel/10 text-steel border border-steel/15';
      }
    };

    return {
      isMobileMenuOpen,
      toasts,
      tabs,
      activeTab,
      activeTabName,
      orders,
      products,
      coupons,
      categories,
      loadingOrders,
      loadingProducts,
      loadingCoupons,
      orderSearchQuery,
      orderFilterStatus,
      productSearchQuery,
      productFilterCategory,
      filteredOrders,
      filteredProducts,
      dashboardStats,
      lowStockVariants,
      categoryAnalysis,
      selectedOrder,
      statusUpdateVal,
      openOrderModal,
      updateOrderStatus,
      quickStatusUpdate,
      productForm,
      openNewProductModal,
      openEditProductModal,
      addProductImageRow,
      removeProductImageRow,
      addProductVariantRow,
      removeProductVariantRow,
      saveProduct,
      deleteProduct,
      getGlobalStock,
      couponForm,
      openNewCouponModal,
      saveCoupon,
      toggleCouponStatus,
      deleteCoupon,
      formatNumber,
      formatDate,
      getStatusClass
    };
  }
}
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
