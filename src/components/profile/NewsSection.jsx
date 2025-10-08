import React, { useState } from 'react';
    import { Button } from '@/components/ui/button';
    import { Input } from '@/components/ui/input';
    import { Textarea } from '@/components/ui/textarea';
    import { useToast } from '@/components/ui/use-toast';
    import { PlusCircle, Newspaper } from 'lucide-react';
    
    const NewsSection = ({ professional, onSave }) => {
      const [news, setNews] = useState(professional.news || []);
      const [showForm, setShowForm] = useState(false);
      const [newArticle, setNewArticle] = useState({ title: '', content: '' });
      const { toast } = useToast();
    
      const handlePublish = () => {
        if (!newArticle.title || !newArticle.content) {
            toast({ title: "Campos requeridos", description: "Título y contenido son obligatorios.", variant: "destructive" });
            return;
        }
        const updatedNews = [{ ...newArticle, id: Date.now(), published_at: new Date().toISOString() }, ...news];
        setNews(updatedNews);
        onSave({ news: updatedNews });
        setShowForm(false);
        setNewArticle({ title: '', content: '' });
        toast({ title: "Novedad publicada", description: "Tu nueva actualización ya es visible en tu perfil." });
      };
    
      return (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-xl">Novedades y Actualizaciones</h3>
            <Button variant="outline" onClick={() => setShowForm(!showForm)}>
              {showForm ? 'Cancelar' : <><PlusCircle className="h-4 w-4 mr-2" /> Nueva Publicación</>}
            </Button>
          </div>
          
          {showForm && (
            <div className="border-2 border-dashed rounded-lg p-4 mb-6 space-y-3">
              <Input type="text" placeholder="Título *" value={newArticle.title} onChange={(e) => setNewArticle({...newArticle, title: e.target.value})} />
              <Textarea placeholder="Contenido (anuncios, logros, participaciones en congresos, etc.) *" value={newArticle.content} onChange={(e) => setNewArticle({...newArticle, content: e.target.value})} rows={4} />
              <Button onClick={handlePublish}>Publicar</Button>
            </div>
          )}
          
          <div className="space-y-4">
            {news.length === 0 ? (
                <div className="text-center py-6 text-gray-500">
                    <Newspaper className="mx-auto h-10 w-10 mb-2" />
                    No hay novedades publicadas.
                </div>
            ) : (
                news.map(article => (
                  <div key={article.id} className="border-b pb-3">
                    <h4 className="font-medium text-gray-800">{article.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{article.content}</p>
                    <p className="text-xs text-gray-400 mt-2">{new Date(article.published_at).toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  </div>
                ))
            )}
          </div>
        </div>
      );
    };
    
    export default NewsSection;