/* eslint-disable @typescript-eslint/no-explicit-any */
import { ExecArgs } from "@medusajs/framework/types"
import {
  ContainerRegistrationKeys,
  Modules,
  ProductStatus,
} from "@medusajs/framework/utils"

export default async function seedData({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const link = container.resolve(ContainerRegistrationKeys.LINK)

  logger.info("Seeding Bodylicious BnB data...")

  const salesChannelModule = container.resolve(Modules.SALES_CHANNEL)
  const regionModule = container.resolve(Modules.REGION)
  const storeModule = container.resolve(Modules.STORE) as any
  const stockLocationModule = container.resolve(Modules.STOCK_LOCATION)
  const fulfillmentModule = container.resolve(Modules.FULFILLMENT) as any
  const productModule = container.resolve(Modules.PRODUCT)
  const apiKeyModule = container.resolve(Modules.API_KEY) as any
  const inventoryModule = container.resolve(Modules.INVENTORY) as any
  const taxModule = container.resolve(Modules.TAX) as any

  // 1. Sales Channel (idempotent)
  let salesChannel: any
  const existingChannels = await salesChannelModule.listSalesChannels({})
  if (existingChannels.length > 0) {
    salesChannel = existingChannels[0]
    logger.info(`  Using existing sales channel: ${salesChannel.name}`)
  } else {
    ;[salesChannel] = await salesChannelModule.createSalesChannels([
      { name: "Bodylicious BnB Online" },
    ])
    logger.info(`  Created sales channel: ${salesChannel.name}`)
  }

  // 2. Store currencies (INR)
  logger.info("Setting store currencies...")
  const [store] = await storeModule.listStores()
  logger.info(`  Store: ${store.name} (${store.id})`)
  await storeModule.updateStores(store.id, {
    supported_currencies: [{ currency_code: "inr", is_default: true }],
  })

  // 3. Region (India, INR) — idempotent
  let region: any
  const existingRegions = await regionModule.listRegions({})
  const existingIndia = existingRegions.find((r: any) => r.name === "India" || r.currency_code === "inr")
  if (existingIndia) {
    region = existingIndia
    logger.info(`  Using existing India region: ${region.id}`)
  } else {
    ;[region] = await regionModule.createRegions([
      {
        name: "India",
        currency_code: "inr",
        countries: ["in"],
        payment_providers: ["pp_system_default"],
      },
    ])
    logger.info(`  Created India region: ${region.id}`)
  }

  // 4. Tax Region — idempotent
  try {
    await taxModule.createTaxRegions([
      { country_code: "in", provider_id: "tp_system" },
    ])
    logger.info("  Created tax region for India")
  } catch (e: any) {
    if (e.message?.includes("already")) {
      logger.info("  Tax region for India already exists")
    } else {
      throw e
    }
  }

  // 5. Stock Location — idempotent
  let stockLocation: any
  const existingLocations = await stockLocationModule.listStockLocations({})
  if (existingLocations.length > 0) {
    stockLocation = existingLocations[0]
    logger.info(`  Using existing stock location: ${stockLocation.name}`)
  } else {
    ;[stockLocation] = await stockLocationModule.createStockLocations([
      {
        name: "Gangtok Warehouse",
        address: {
          address_1: "Industrial Area, Ranka Road",
          city: "Gangtok",
          province: "Sikkim",
          postal_code: "737101",
          country_code: "in",
        },
      },
    ])
    logger.info(`  Created stock location: ${stockLocation.name}`)
  }

  // 6. Fulfillment Set — idempotent
  let fulfillmentSet: any
  const existingSets = await fulfillmentModule.listFulfillmentSets({})
  if (existingSets.length > 0) {
    fulfillmentSet = existingSets[0]
    logger.info(`  Using existing fulfillment set: ${fulfillmentSet.name}`)
  } else {
    ;[fulfillmentSet] = await fulfillmentModule.createFulfillmentSets([
      {
        name: "India Shipping",
        type: "shipping",
        service_zones: [
          {
            name: "India",
            geo_zones: [{ country_code: "in", type: "country" }],
          },
        ],
      },
    ])
    logger.info(`  Created fulfillment set: ${fulfillmentSet.name}`)
  }

  // 7. Shipping Profile — idempotent
  let shippingProfile: any
  const existingProfiles = await fulfillmentModule.listShippingProfiles({})
  if (existingProfiles.length > 0) {
    shippingProfile = existingProfiles[0]
    logger.info(`  Using existing shipping profile: ${shippingProfile.name}`)
  } else {
    ;[shippingProfile] = await fulfillmentModule.createShippingProfiles([
      { name: "Default Shipping Profile", type: "default" },
    ])
    logger.info(`  Created shipping profile: ${shippingProfile.name}`)
  }

  // 8. Links (idempotent — skip if already exists)
  logger.info("Creating links...")
  try {
    await link.create({
      [Modules.STOCK_LOCATION]: { stock_location_id: stockLocation.id },
      [Modules.FULFILLMENT]: { fulfillment_provider_id: "manual_manual" },
    })
    logger.info("  Linked stock location → fulfillment provider")
  } catch (e: any) {
    if (!e.message?.includes("already")) throw e
  }
  try {
    await link.create({
      [Modules.STOCK_LOCATION]: { stock_location_id: stockLocation.id },
      [Modules.FULFILLMENT]: { fulfillment_set_id: fulfillmentSet.id },
    })
    logger.info("  Linked stock location → fulfillment set")
  } catch (e: any) {
    if (!e.message?.includes("already")) throw e
  }

  // 9. Shipping Options — idempotent
  const serviceZone = fulfillmentSet.service_zones?.[0]
  if (serviceZone) {
    const existingOptions = await fulfillmentModule.listShippingOptions({})
    if (existingOptions.length === 0) {
      logger.info("Creating shipping options...")
      await fulfillmentModule.createShippingOptions([
        {
          name: "Standard Shipping",
          price_type: "flat",
          provider_id: "manual_manual",
          service_zone_id: serviceZone.id,
          shipping_profile_id: shippingProfile.id,
          type: { label: "Standard", description: "Delivered in 5–7 business days", code: "standard" },
          prices: [{ currency_code: "inr", amount: 60 }],
          rules: [
            { attribute: "enabled_in_store", value: "true", operator: "eq" },
            { attribute: "is_return", value: "false", operator: "eq" },
          ],
        },
        {
          name: "Express Shipping",
          price_type: "flat",
          provider_id: "manual_manual",
          service_zone_id: serviceZone.id,
          shipping_profile_id: shippingProfile.id,
          type: { label: "Express", description: "Delivered in 2–3 business days", code: "express" },
          prices: [{ currency_code: "inr", amount: 150 }],
          rules: [
            { attribute: "enabled_in_store", value: "true", operator: "eq" },
            { attribute: "is_return", value: "false", operator: "eq" },
          ],
        },
      ])
      logger.info("  Created Standard + Express shipping options")
    } else {
      logger.info(`  Using existing ${existingOptions.length} shipping options`)
    }
  }

  // 10. Publishable API Key — idempotent
  let apiKey: any
  const existingKeys = await apiKeyModule.listApiKeys({ type: "publishable" })
  if (existingKeys.length > 0) {
    apiKey = existingKeys[0]
    logger.info(`  Using existing API key: ${apiKey.title}`)
  } else {
    ;[apiKey] = await apiKeyModule.createApiKeys([
      { title: "Storefront", type: "publishable", created_by: "seed" },
    ])
    logger.info(`  Created API key: ${apiKey.title}`)
    try {
      await link.create({
        [Modules.API_KEY]: { api_key_id: apiKey.id },
        [Modules.SALES_CHANNEL]: { sales_channel_id: salesChannel.id },
      })
      logger.info("  Linked API key → sales channel")
    } catch (e: any) {
      if (!e.message?.includes("already")) throw e
    }
  }

  // 11. Product Categories — idempotent
  let categories: any[]
  const existingCategories = await productModule.listProductCategories({})
  if (existingCategories.length > 0) {
    categories = existingCategories
    logger.info(`  Using existing ${categories.length} categories`)
  } else {
    categories = await productModule.createProductCategories([
      { name: "Bar Soaps", handle: "bar-soaps", is_active: true },
      { name: "Body Butters", handle: "body-butters", is_active: true },
      { name: "Hair Care", handle: "hair-care", is_active: true },
      { name: "Gift Sets", handle: "gift-sets", is_active: true },
    ])
    logger.info(`  Created ${categories.length} categories`)
  }

  const catMap: Record<string, string> = {}
  for (const cat of categories) {
    catMap[cat.handle] = cat.id
  }

  // 12. Products — idempotent
  const existingProducts = await productModule.listProducts({})
  if (existingProducts.length === 0) {
    logger.info("Creating products...")
    const productData = [
      {
        title: "Himalayan Lavender Bar Soap",
        handle: "himalayan-lavender-bar-soap",
        description: "Cold-processed with lavender grown in the Sikkim hills. Calming, antibacterial, and gentle on sensitive skin.",
        category_ids: [catMap["bar-soaps"]],
        status: ProductStatus.PUBLISHED,
        shipping_profile_id: shippingProfile.id,
        options: [{ title: "Variant", values: ["Single Bar", "Set of 3"] }],
        variants: [
          { title: "Single Bar", options: { Variant: "Single Bar" }, sku: "HLB-SINGLE", prices: [{ amount: 35000, currency_code: "inr" }] },
          { title: "Set of 3", options: { Variant: "Set of 3" }, sku: "HLB-SET3", prices: [{ amount: 89900, currency_code: "inr" }] },
        ],
        sales_channels: [{ id: salesChannel.id }],
      },
      {
        title: "Rhododendron & Honey Soap",
        handle: "rhododendron-honey-soap",
        description: "Made with wild rhododendron nectar and raw honey from local apiaries. Rich, moisturising, and gently exfoliating.",
        category_ids: [catMap["bar-soaps"]],
        status: ProductStatus.PUBLISHED,
        shipping_profile_id: shippingProfile.id,
        options: [{ title: "Variant", values: ["Single Bar", "Set of 3"] }],
        variants: [
          { title: "Single Bar", options: { Variant: "Single Bar" }, sku: "RHS-SINGLE", prices: [{ amount: 35000, currency_code: "inr" }] },
          { title: "Set of 3", options: { Variant: "Set of 3" }, sku: "RHS-SET3", prices: [{ amount: 89900, currency_code: "inr" }] },
        ],
        sales_channels: [{ id: salesChannel.id }],
      },
      {
        title: "Charcoal & Neem Clarifying Soap",
        handle: "charcoal-neem-soap",
        description: "Activated charcoal and neem oil deeply cleanse without stripping. Ideal for oily and acne-prone skin.",
        category_ids: [catMap["bar-soaps"]],
        status: ProductStatus.PUBLISHED,
        shipping_profile_id: shippingProfile.id,
        options: [{ title: "Variant", values: ["Single Bar"] }],
        variants: [
          { title: "Single Bar", options: { Variant: "Single Bar" }, sku: "CNS-SINGLE", prices: [{ amount: 35000, currency_code: "inr" }] },
        ],
        sales_channels: [{ id: salesChannel.id }],
      },
      {
        title: "Oatmeal & Milk Gentle Soap",
        handle: "oatmeal-milk-soap",
        description: "Finely ground oats and milk create a creamy, soothing lather. Perfect for dry and sensitive skin.",
        category_ids: [catMap["bar-soaps"]],
        status: ProductStatus.PUBLISHED,
        shipping_profile_id: shippingProfile.id,
        options: [{ title: "Variant", values: ["Single Bar", "Set of 3"] }],
        variants: [
          { title: "Single Bar", options: { Variant: "Single Bar" }, sku: "OMS-SINGLE", prices: [{ amount: 35000, currency_code: "inr" }] },
          { title: "Set of 3", options: { Variant: "Set of 3" }, sku: "OMS-SET3", prices: [{ amount: 89900, currency_code: "inr" }] },
        ],
        sales_channels: [{ id: salesChannel.id }],
      },
      {
        title: "Turmeric & Sandalwood Brightening Soap",
        handle: "turmeric-sandalwood-soap",
        description: "Wild turmeric and sandalwood powder gently brighten and even skin tone. A mountain wellness essential.",
        category_ids: [catMap["bar-soaps"]],
        status: ProductStatus.PUBLISHED,
        shipping_profile_id: shippingProfile.id,
        options: [{ title: "Variant", values: ["Single Bar"] }],
        variants: [
          { title: "Single Bar", options: { Variant: "Single Bar" }, sku: "TSS-SINGLE", prices: [{ amount: 35000, currency_code: "inr" }] },
        ],
        sales_channels: [{ id: salesChannel.id }],
      },
      {
        title: "Shea & Calendula Body Butter",
        handle: "shea-calendula-body-butter",
        description: "Whipped shea butter infused with calendula petals grown in our garden. Deeply moisturising with a delicate floral scent.",
        category_ids: [catMap["body-butters"]],
        status: ProductStatus.PUBLISHED,
        shipping_profile_id: shippingProfile.id,
        options: [{ title: "Size", values: ["100 ml", "200 ml"] }],
        variants: [
          { title: "100 ml", options: { Size: "100 ml" }, sku: "SCB-100", prices: [{ amount: 55000, currency_code: "inr" }] },
          { title: "200 ml", options: { Size: "200 ml" }, sku: "SCB-200", prices: [{ amount: 89900, currency_code: "inr" }] },
        ],
        sales_channels: [{ id: salesChannel.id }],
      },
      {
        title: "Cocoa & Coconut Whipped Butter",
        handle: "cocoa-coconut-whipped-butter",
        description: "Raw cocoa butter and virgin coconut oil whipped to a light, airy texture. Rich in antioxidants, smells like paradise.",
        category_ids: [catMap["body-butters"]],
        status: ProductStatus.PUBLISHED,
        shipping_profile_id: shippingProfile.id,
        options: [{ title: "Size", values: ["100 ml", "200 ml"] }],
        variants: [
          { title: "100 ml", options: { Size: "100 ml" }, sku: "CCW-100", prices: [{ amount: 55000, currency_code: "inr" }] },
          { title: "200 ml", options: { Size: "200 ml" }, sku: "CCW-200", prices: [{ amount: 89900, currency_code: "inr" }] },
        ],
        sales_channels: [{ id: salesChannel.id }],
      },
      {
        title: "Mango & Honey Body Butter",
        handle: "mango-honey-body-butter",
        description: "Mango butter blended with mountain honey for intense hydration. Non-greasy, fast-absorbing, and subtly sweet.",
        category_ids: [catMap["body-butters"]],
        status: ProductStatus.PUBLISHED,
        shipping_profile_id: shippingProfile.id,
        options: [{ title: "Size", values: ["100 ml"] }],
        variants: [
          { title: "100 ml", options: { Size: "100 ml" }, sku: "MHB-100", prices: [{ amount: 55000, currency_code: "inr" }] },
        ],
        sales_channels: [{ id: salesChannel.id }],
      },
      {
        title: "Bhringraj & Amla Hair Oil",
        handle: "bhringraj-amla-hair-oil",
        description: "Cold-pressed bhringraj and amla oils steeped with mountain herbs. Strengthens roots, reduces hair fall, promotes growth.",
        category_ids: [catMap["hair-care"]],
        status: ProductStatus.PUBLISHED,
        shipping_profile_id: shippingProfile.id,
        options: [{ title: "Size", values: ["100 ml", "200 ml"] }],
        variants: [
          { title: "100 ml", options: { Size: "100 ml" }, sku: "BAO-100", prices: [{ amount: 45000, currency_code: "inr" }] },
          { title: "200 ml", options: { Size: "200 ml" }, sku: "BAO-200", prices: [{ amount: 75000, currency_code: "inr" }] },
        ],
        sales_channels: [{ id: salesChannel.id }],
      },
      {
        title: "Shikakai & Reetha Hair Wash",
        handle: "shikakai-reetha-hair-wash",
        description: "Traditional Ayurvedic hair cleanser made from shikakai and reetha pods. Chemical-free, gentle, and leaves hair silky.",
        category_ids: [catMap["hair-care"]],
        status: ProductStatus.PUBLISHED,
        shipping_profile_id: shippingProfile.id,
        options: [{ title: "Size", values: ["200 ml", "500 ml"] }],
        variants: [
          { title: "200 ml", options: { Size: "200 ml" }, sku: "SRH-200", prices: [{ amount: 39900, currency_code: "inr" }] },
          { title: "500 ml", options: { Size: "500 ml" }, sku: "SRH-500", prices: [{ amount: 74900, currency_code: "inr" }] },
        ],
        sales_channels: [{ id: salesChannel.id }],
      },
      {
        title: "Hibiscus & Fenugreek Hair Mask",
        handle: "hibiscus-fenugreek-hair-mask",
        description: "Dried hibiscus flowers and fenugreek ground into a nourishing hair mask. Restores shine and bounce to dull hair.",
        category_ids: [catMap["hair-care"]],
        status: ProductStatus.PUBLISHED,
        shipping_profile_id: shippingProfile.id,
        options: [{ title: "Variant", values: ["150 g"] }],
        variants: [
          { title: "150 g", options: { Variant: "150 g" }, sku: "HFM-150", prices: [{ amount: 49900, currency_code: "inr" }] },
        ],
        sales_channels: [{ id: salesChannel.id }],
      },
      {
        title: "Mountain Wellness Gift Set",
        handle: "mountain-wellness-gift-set",
        description: "A curated gift set with Lavender Soap, Shea Body Butter, and Bhringraj Hair Oil. Wrapped in handwoven khadi cloth.",
        category_ids: [catMap["gift-sets"]],
        status: ProductStatus.PUBLISHED,
        shipping_profile_id: shippingProfile.id,
        options: [{ title: "Variant", values: ["Standard"] }],
        variants: [
          { title: "Standard", options: { Variant: "Standard" }, sku: "MWS-STD", prices: [{ amount: 199900, currency_code: "inr" }] },
        ],
        sales_channels: [{ id: salesChannel.id }],
      },
      {
        title: "Bath Ritual Gift Set",
        handle: "bath-ritual-gift-set",
        description: "Three artisanal soaps (Lavender, Turmeric-Sandalwood, Oatmeal-Milk) with a loofah and a beeswax candle.",
        category_ids: [catMap["gift-sets"]],
        status: ProductStatus.PUBLISHED,
        shipping_profile_id: shippingProfile.id,
        options: [{ title: "Variant", values: ["Standard"] }],
        variants: [
          { title: "Standard", options: { Variant: "Standard" }, sku: "BRS-STD", prices: [{ amount: 149900, currency_code: "inr" }] },
        ],
        sales_channels: [{ id: salesChannel.id }],
      },
      {
        title: "Complete Body Care Gift Set",
        handle: "complete-body-care-gift-set",
        description: "Everything you need: Lavender Soap, Cocoa Body Butter, Hair Oil, and a handwoven cotton pouch.",
        category_ids: [catMap["gift-sets"]],
        status: ProductStatus.PUBLISHED,
        shipping_profile_id: shippingProfile.id,
        options: [{ title: "Variant", values: ["Standard"] }],
        variants: [
          { title: "Standard", options: { Variant: "Standard" }, sku: "CBC-STD", prices: [{ amount: 299900, currency_code: "inr" }] },
        ],
        sales_channels: [{ id: salesChannel.id }],
      },
    ]

    const createdProducts = await productModule.createProducts(productData)
    logger.info(`  Created ${createdProducts.length} products`)
  } else {
    logger.info(`  Using existing ${existingProducts.length} products`)
  }

  // 13. Inventory Levels — idempotent
  logger.info("Setting up inventory levels...")
  const inventoryItems = await inventoryModule.listInventoryItems({})
  const existingLevels = await inventoryModule.listInventoryLevels({})
  for (const item of inventoryItems) {
    const hasLevel = existingLevels.some((l: any) => l.inventory_item_id === item.id)
    if (!hasLevel) {
      await inventoryModule.createInventoryLevels([
        {
          inventory_item_id: item.id,
          location_id: stockLocation.id,
          stocked_quantity: 100,
        },
      ])
    }
  }
  logger.info(`  Inventory: ${inventoryItems.length} items at Gangtok Warehouse`)

  // Summary
  const allProducts = await productModule.listProducts({})
  logger.info("")
  logger.info("=== SEED COMPLETE ===")
  logger.info(`  Sales Channel: ${salesChannel.name}`)
  logger.info(`  Region: India (INR)`)
  logger.info(`  Stock Location: Gangtok Warehouse`)
  logger.info(`  Shipping: Standard ₹60 / Express ₹150`)
  logger.info(`  Categories: ${categories.length}`)
  logger.info(`  Products: ${allProducts.length}`)
  logger.info(`  API Key: ${apiKey.token}`)
}
