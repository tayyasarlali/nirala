export default function Page() {
  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-4 text-3xl font-bold text-center">Contact Us</h1>
      <form className="space-y-4">
        <input type="text" className="p-2 w-full border rounded" placeholder="Name" />
        <input type="email" className="p-2 w-full border rounded" placeholder="Email" />
        <textarea className="p-2 w-full border rounded" rows={4} placeholder="Message"></textarea>
        <button type="submit" className="px-4 py-2 w-full text-white bg-pink-700 rounded hover:bg-pink-900">
          Send
        </button>
      </form>
    </div>
  );
}
