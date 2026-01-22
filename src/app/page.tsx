"use client"

import * as React from "react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@mijn-ui/components/alert-dialog"
import { Button } from "@mijn-ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@mijn-ui/components/dialog"
import { Input } from "@mijn-ui/components/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@mijn-ui/components/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
} from "@mijn-ui/components/table"
import { Textarea } from "@mijn-ui/components/textarea/textarea"
import { Edit2, Plus, Search, Trash2 } from "lucide-react"

type Product = {
  id: number
  title: string
  description: string
  category: string
  price: number
  stock: number
  brand: string
  rating: number
  availabilityStatus: string
}

// Mock data for products
const initialProducts: Product[] = [
  {
    id: 1,
    title: "iPhone 15 Pro",
    description: "Latest iPhone with advanced camera system",
    category: "Electronics",
    price: 999,
    stock: 50,
    brand: "Apple",
    rating: 4.8,
    availabilityStatus: "In Stock",
  },
  {
    id: 2,
    title: "Samsung Galaxy S24",
    description: "Flagship Android smartphone",
    category: "Electronics",
    price: 899,
    stock: 30,
    brand: "Samsung",
    rating: 4.7,
    availabilityStatus: "In Stock",
  },
  {
    id: 3,
    title: "MacBook Pro 14",
    description: "Professional laptop with M3 chip",
    category: "Electronics",
    price: 1999,
    stock: 20,
    brand: "Apple",
    rating: 4.9,
    availabilityStatus: "In Stock",
  },
  {
    id: 4,
    title: "Dell XPS 13",
    description: "Ultra-portable laptop for professionals",
    category: "Electronics",
    price: 1299,
    stock: 0,
    brand: "Dell",
    rating: 4.5,
    availabilityStatus: "Out of Stock",
  },
]

const categories = [
  "Electronics",
  "Clothing",
  "Books",
  "Home & Garden",
  "Sports",
]
const brands = ["Apple", "Samsung", "Dell", "Nike", "Sony", "LG"]

const ProductForm = ({
  formData,
  setFormData,
  onSubmit,
  submitLabel,
  onCancel,
}: {
  formData: Omit<Product, "id">
  setFormData: React.Dispatch<React.SetStateAction<Omit<Product, "id">>>
  onSubmit: () => void
  submitLabel: string
  onCancel: () => void
}) => (
  <div className="space-y-4">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Input
        label="Product Title"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        required
      />

      <Select
        value={formData.category}
        onValueChange={(value) =>
          setFormData({ ...formData, category: value })
        }
      >
        <SelectTrigger>
          <SelectValue placeholder="Select Category" />
        </SelectTrigger>
        <SelectContent>
          {categories.map((category) => (
            <SelectItem key={category} value={category}>
              {category}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={formData.brand}
        onValueChange={(value) => setFormData({ ...formData, brand: value })}
      >
        <SelectTrigger>
          <SelectValue placeholder="Select Brand" />
        </SelectTrigger>
        <SelectContent>
          {brands.map((brand) => (
            <SelectItem key={brand} value={brand}>
              {brand}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Input
        label="Price"
        type="number"
        value={formData.price}
        onChange={(e) =>
          setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })
        }
        required
      />

      <Input
        label="Stock"
        type="number"
        value={formData.stock}
        onChange={(e) =>
          setFormData({ ...formData, stock: parseInt(e.target.value) || 0 })
        }
        required
      />

      <Input
        label="Rating"
        type="number"
        step="0.1"
        min="0"
        max="5"
        value={formData.rating}
        onChange={(e) =>
          setFormData({
            ...formData,
            rating: parseFloat(e.target.value) || 0,
          })
        }
      />
    </div>

    <Textarea
      placeholder="Product Description"
      value={formData.description}
      onChange={(e) =>
        setFormData({ ...formData, description: e.target.value })
      }
      rows={3}
    />

    <Select
      value={formData.availabilityStatus}
      onValueChange={(value) =>
        setFormData({ ...formData, availabilityStatus: value })
      }
    >
      <SelectTrigger>
        <SelectValue placeholder="Availability Status" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="In Stock">In Stock</SelectItem>
        <SelectItem value="Out of Stock">Out of Stock</SelectItem>
        <SelectItem value="Low Stock">Low Stock</SelectItem>
      </SelectContent>
    </Select>

    <div className="flex justify-end space-x-2 pt-4">
      <Button variant="outline" onClick={onCancel}>
        Cancel
      </Button>
      <Button onClick={onSubmit}>{submitLabel}</Button>
    </div>
  </div>
)

const App = () => {
  const [products, setProducts] = React.useState<Product[]>(initialProducts)
  const [searchTerm, setSearchTerm] = React.useState("")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = React.useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = React.useState(false)
  const [editingProduct, setEditingProduct] = React.useState<Product | null>(
    null,
  )
  const [formData, setFormData] = React.useState<Omit<Product, "id">>({
    title: "",
    description: "",
    category: "",
    price: 0,
    stock: 0,
    brand: "",
    rating: 0,
    availabilityStatus: "In Stock",
  })

  const filteredProducts = products.filter(
    (product) =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      category: "",
      price: 0,
      stock: 0,
      brand: "",
      rating: 0,
      availabilityStatus: "In Stock",
    })
  }

  const handleCreate = () => {
    const newProduct: Product = {
      ...formData,
      id: Math.max(...products.map((p) => p.id)) + 1,
    }
    setProducts([...products, newProduct])
    setIsCreateDialogOpen(false)
    resetForm()
  }

  const handleEdit = (product: Product) => {
    setEditingProduct(product)
    setFormData({
      title: product.title,
      description: product.description,
      category: product.category,
      price: product.price,
      stock: product.stock,
      brand: product.brand,
      rating: product.rating,
      availabilityStatus: product.availabilityStatus,
    })
    setIsEditDialogOpen(true)
  }

  const handleUpdate = () => {
    if (editingProduct) {
      setProducts(
        products.map((p) =>
          p.id === editingProduct.id
            ? { ...formData, id: editingProduct.id }
            : p,
        ),
      )
      setIsEditDialogOpen(false)
      setEditingProduct(null)
      resetForm()
    }
  }

  const handleDelete = (id: number) => {
    setProducts(products.filter((p) => p.id !== id))
  }


  return (
    <div className="container  p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Product Management</h1>

        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Product</DialogTitle>
            </DialogHeader>
            <ProductForm 
              formData={formData}
              setFormData={setFormData}
              onSubmit={handleCreate} 
              submitLabel="Create Product"
              onCancel={() => {
                setIsCreateDialogOpen(false)
                resetForm()
              }}
            />
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center space-x-2">
        <div className="relative flex-1 max-w-md">
          <Input
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            startIcon={<Search className="h-4 w-4" />}
          />
        </div>
      </div>

      <div>
        <div className="rounded-lg border bg-surface overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHeaderCell>Product</TableHeaderCell>
                <TableHeaderCell>Category</TableHeaderCell>
                <TableHeaderCell>Brand</TableHeaderCell>
                <TableHeaderCell>Price</TableHeaderCell>
                <TableHeaderCell>Stock</TableHeaderCell>
                <TableHeaderCell>Status</TableHeaderCell>
                <TableHeaderCell>Rating</TableHeaderCell>
                <TableHeaderCell>Actions</TableHeaderCell>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredProducts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8">
                    <p className="text-muted-foreground">No products found</p>
                  </TableCell>
                </TableRow>
              ) : (
                filteredProducts.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{product.title}</p>
                        <p className="text-sm text-muted-foreground truncate max-w-48">
                          {product.description}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>{product.category}</TableCell>
                    <TableCell>{product.brand}</TableCell>
                    <TableCell>${product.price}</TableCell>
                    <TableCell>{product.stock}</TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center gap-2 text-xs px-2 py-1 rounded-full ${
                          product.availabilityStatus === "In Stock"
                            ? "bg-green-100 text-green-800"
                            : product.availabilityStatus === "Low Stock"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            product.availabilityStatus === "In Stock"
                              ? "bg-green-500"
                              : product.availabilityStatus === "Low Stock"
                                ? "bg-yellow-500"
                                : "bg-red-500"
                          }`}
                        />
                        {product.availabilityStatus}
                      </span>
                    </TableCell>
                    <TableCell>{product.rating}/5</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(product)}
                        >
                          <Edit2 className="h-3 w-3" />
                        </Button>

                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button size="sm" variant="outline" color="danger">
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>
                                Delete Product
                              </AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete &quot;
                                {product.title}&quot;? This action cannot be
                                undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDelete(product.id)}
                                className="bg-red-500 hover:bg-red-600"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
          </DialogHeader>
          <ProductForm 
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleUpdate} 
            submitLabel="Update Product"
            onCancel={() => {
              setIsEditDialogOpen(false)
              setEditingProduct(null)
              resetForm()
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default App
