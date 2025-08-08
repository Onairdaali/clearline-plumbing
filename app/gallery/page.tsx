export default function GalleryPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-blue-700">Project Gallery</h1>
      <p className="mt-4">A few of our proudest projects and transformations:</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        <div className="bg-gray-100 h-40 rounded shadow-sm">Image 1</div>
        <div className="bg-gray-100 h-40 rounded shadow-sm">Image 2</div>
        <div className="bg-gray-100 h-40 rounded shadow-sm">Image 3</div>
        <div className="bg-gray-100 h-40 rounded shadow-sm">Image 4</div>
        <div className="bg-gray-100 h-40 rounded shadow-sm">Image 5</div>
        <div className="bg-gray-100 h-40 rounded shadow-sm">Image 6</div>
      </div>
    </div>
  );
}
