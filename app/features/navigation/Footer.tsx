// app/features/navigation/components/Footer.tsx
export function Footer() {
  return (
    <footer className="bg-blue-500 py-10">
      <div className="section-description max-w-7xl mx-auto">
        <div className="flex justify-between items-center">
          <div>
            <div>logo</div>
            <div className="info">
              <div>tel</div>
              <div>email</div>
            </div>
          </div>

          <div>
            <div className="flex gap-20">
              <div>usluge</div>
              <div>nav</div>
            </div>
            <div>social</div>
            <div>copyright</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
