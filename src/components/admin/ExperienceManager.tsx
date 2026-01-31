import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { getExperience, saveExperience, generateId, type Experience } from "@/lib/data";

export function ExperienceManager() {
  const [experience, setExperience] = useState<Experience[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingExp, setEditingExp] = useState<Experience | null>(null);
  const [formData, setFormData] = useState<Omit<Experience, "id">>({
    company: "",
    role: "",
    period: "",
    description: "",
    achievements: [],
  });
  const [achievementsInput, setAchievementsInput] = useState("");

  useEffect(() => {
    setExperience(getExperience());
  }, []);

  const resetForm = () => {
    setFormData({
      company: "",
      role: "",
      period: "",
      description: "",
      achievements: [],
    });
    setAchievementsInput("");
    setEditingExp(null);
  };

  const handleOpenDialog = (exp?: Experience) => {
    if (exp) {
      setEditingExp(exp);
      setFormData({
        company: exp.company,
        role: exp.role,
        period: exp.period,
        description: exp.description,
        achievements: exp.achievements,
      });
      setAchievementsInput(exp.achievements.join("\n"));
    } else {
      resetForm();
    }
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    const achievementsArray = achievementsInput
      .split("\n")
      .map((a) => a.trim())
      .filter(Boolean);

    if (editingExp) {
      const updated = experience.map((e) =>
        e.id === editingExp.id
          ? { ...formData, id: editingExp.id, achievements: achievementsArray }
          : e
      );
      setExperience(updated);
      saveExperience(updated);
    } else {
      const newExp: Experience = {
        ...formData,
        id: generateId(),
        achievements: achievementsArray,
      };
      const updated = [newExp, ...experience];
      setExperience(updated);
      saveExperience(updated);
    }

    setIsDialogOpen(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    const updated = experience.filter((e) => e.id !== id);
    setExperience(updated);
    saveExperience(updated);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-display font-bold">Experience</h2>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="w-4 h-4 mr-2" />
              Add Experience
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingExp ? "Edit Experience" : "Add New Experience"}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="company">Company</Label>
                  <Input
                    id="company"
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    placeholder="Company name"
                  />
                </div>
                <div>
                  <Label htmlFor="role">Role</Label>
                  <Input
                    id="role"
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value })
                    }
                    placeholder="Your role"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="period">Period</Label>
                <Input
                  id="period"
                  value={formData.period}
                  onChange={(e) =>
                    setFormData({ ...formData, period: e.target.value })
                  }
                  placeholder="2022 - Present"
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Brief description of your role"
                  rows={2}
                />
              </div>
              <div>
                <Label htmlFor="achievements">Achievements (one per line)</Label>
                <Textarea
                  id="achievements"
                  value={achievementsInput}
                  onChange={(e) => setAchievementsInput(e.target.value)}
                  placeholder="Led team of 5 developers...
Improved performance by 40%..."
                  rows={4}
                />
              </div>
              <Button onClick={handleSave} className="w-full">
                {editingExp ? "Save Changes" : "Add Experience"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {experience.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="glass">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{exp.role}</h3>
                      <span className="text-sm text-muted-foreground">
                        at {exp.company}
                      </span>
                    </div>
                    <p className="text-sm text-primary">{exp.period}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {exp.description}
                    </p>
                    <ul className="mt-2 space-y-1">
                      {exp.achievements.slice(0, 2).map((achievement, i) => (
                        <li
                          key={i}
                          className="text-xs text-muted-foreground flex items-start gap-2"
                        >
                          <span className="text-primary">▹</span>
                          {achievement}
                        </li>
                      ))}
                      {exp.achievements.length > 2 && (
                        <li className="text-xs text-muted-foreground">
                          +{exp.achievements.length - 2} more...
                        </li>
                      )}
                    </ul>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => handleOpenDialog(exp)}
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => handleDelete(exp.id)}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
