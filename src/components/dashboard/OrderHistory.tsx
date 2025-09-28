"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Package, Eye, Download, RefreshCw, CheckCircle, Clock, XCircle } from "lucide-react"
import type { Order, OrderStatus } from "../../types"
import { Button } from "../common/Button"

interface OrderHistoryProps {
  orders: Order[]
}

const statusConfig = {
  pending: { icon: Clock, color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/30" },
  processing: { icon: RefreshCw, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/30" },
  completed: { icon: CheckCircle, color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/30" },
  cancelled: { icon: XCircle, color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/30" },
  refunded: { icon: RefreshCw, color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/30" },
}

export const OrderHistory: React.FC<OrderHistoryProps> = ({ orders }) => {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  const getStatusConfig = (status: OrderStatus) => statusConfig[status]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Order History</h2>
        <div className="text-sm text-slate-400">{orders.length} orders total</div>
      </div>

      <div className="space-y-4">
        {orders.map((order, index) => {
          const statusInfo = getStatusConfig(order.status)
          const StatusIcon = statusInfo.icon

          return (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-800/30 rounded-lg border border-slate-700/50 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                      <Package className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">Order #{order.id.slice(-8)}</h3>
                      <p className="text-sm text-slate-400">
                        {new Date(order.createdAt).toLocaleDateString()} • {order.items.length} items
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div
                      className={`flex items-center gap-2 px-3 py-1 rounded-full ${statusInfo.bg} ${statusInfo.border} border`}
                    >
                      <StatusIcon className={`w-4 h-4 ${statusInfo.color}`} />
                      <span className={`text-sm font-medium ${statusInfo.color} capitalize`}>{order.status}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-white">${order.total.toFixed(2)}</p>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <h4 className="text-sm font-medium text-slate-300 mb-2">Items</h4>
                    <div className="space-y-1">
                      {order.items.slice(0, 3).map((item) => (
                        <p key={item.gameId} className="text-sm text-slate-400">
                          {item.title} × {item.quantity}
                        </p>
                      ))}
                      {order.items.length > 3 && (
                        <p className="text-sm text-slate-500">+{order.items.length - 3} more items</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-slate-300 mb-2">Payment</h4>
                    <p className="text-sm text-slate-400">
                      {order.paymentMethod.type === "card"
                        ? `•••• •••• •••• ${order.paymentMethod.last4}`
                        : order.paymentMethod.type}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Button
                    onClick={() => setSelectedOrder(selectedOrder?.id === order.id ? null : order)}
                    variant="outline"
                    size="sm"
                    className="border-slate-600 text-slate-300 hover:bg-slate-700"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    {selectedOrder?.id === order.id ? "Hide Details" : "View Details"}
                  </Button>

                  {order.status === "completed" && order.gameKeys && (
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                      <Download className="w-4 h-4 mr-2" />
                      Download Keys
                    </Button>
                  )}
                </div>

                {/* Order Details */}
                {selectedOrder?.id === order.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6 pt-6 border-t border-slate-700"
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium text-white mb-3">Order Items</h4>
                        <div className="space-y-3">
                          {order.items.map((item) => (
                            <div key={item.gameId} className="flex justify-between items-center">
                              <span className="text-slate-300">
                                {item.title} × {item.quantity}
                              </span>
                              <span className="text-white font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                        <div className="border-t border-slate-700 mt-3 pt-3">
                          <div className="flex justify-between items-center text-lg font-bold">
                            <span className="text-white">Total</span>
                            <span className="text-white">${order.total.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-white mb-3">Billing Address</h4>
                        <div className="text-sm text-slate-300 space-y-1">
                          <p>
                            {order.billingAddress.firstName} {order.billingAddress.lastName}
                          </p>
                          <p>{order.billingAddress.address1}</p>
                          {order.billingAddress.address2 && <p>{order.billingAddress.address2}</p>}
                          <p>
                            {order.billingAddress.city}, {order.billingAddress.state} {order.billingAddress.zipCode}
                          </p>
                          <p>{order.billingAddress.country}</p>
                        </div>
                      </div>
                    </div>

                    {order.gameKeys && order.gameKeys.length > 0 && (
                      <div className="mt-6">
                        <h4 className="font-medium text-white mb-3">Game Keys</h4>
                        <div className="grid gap-3">
                          {order.gameKeys.map((key) => (
                            <div key={key.id} className="bg-slate-700/50 rounded-lg p-4 border border-slate-600">
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="font-medium text-white">{key.gameId}</p>
                                  <p className="text-sm text-slate-400">Platform: {key.platform}</p>
                                </div>
                                <div className="text-right">
                                  {key.isRevealed ? (
                                    <div className="font-mono text-sm bg-slate-800 px-3 py-2 rounded border">
                                      {key.key}
                                    </div>
                                  ) : (
                                    <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                                      Reveal Key
                                    </Button>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>

      {orders.length === 0 && (
        <div className="text-center py-12">
          <Package className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">No orders yet</h3>
          <p className="text-slate-400 mb-6">Start shopping to see your order history here!</p>
          <Button onClick={() => (window.location.href = "/games")}>Browse Games</Button>
        </div>
      )}
    </div>
  )
}
