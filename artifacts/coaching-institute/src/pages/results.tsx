import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useResults } from "@/hooks/use-coaching-data";
import { Trophy, Medal } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Results() {
  const { data: results, isLoading } = useResults();
  const [activeExam, setActiveExam] = useState("All");

  const exams = ["All", "JEE Advanced", "JEE Main", "NEET UG", "Foundation"];

  const filteredResults = results?.filter(
    r => activeExam === "All" || r.exam === activeExam || (activeExam === "Foundation" && !r.exam.includes("JEE") && !r.exam.includes("NEET"))
  );

  return (
    <div className="w-full bg-white pb-24">
      {/* Hero Banner */}
      <div className="bg-primary text-white py-24 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[300px] h-[300px] bg-blue-500/20 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", bounce: 0.5, duration: 1 }}
            className="w-24 h-24 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-8 backdrop-blur-md border border-white/20 shadow-[0_0_40px_rgba(255,255,255,0.1)]"
          >
            <Trophy className="h-12 w-12 text-accent" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-bold mb-6"
          >
            Hall of <span className="text-accent">Fame</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/80 max-w-2xl mx-auto font-medium"
          >
            Celebrating the extraordinary achievements and relentless hard work of our top performers.
          </motion.p>
        </div>
      </div>

      {/* Total Selections Stats Banner */}
      <div className="bg-secondary border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-wrap justify-around items-center gap-8 text-center">
          <div>
            <div className="text-4xl font-display font-bold text-primary">500+</div>
            <div className="text-sm font-bold text-gray-600 uppercase">IIT Selections</div>
          </div>
          <div className="w-px h-12 bg-gray-300 hidden md:block"></div>
          <div>
            <div className="text-4xl font-display font-bold text-primary">1200+</div>
            <div className="text-sm font-bold text-gray-600 uppercase">NEET Selections</div>
          </div>
          <div className="w-px h-12 bg-gray-300 hidden md:block"></div>
          <div>
            <div className="text-4xl font-display font-bold text-primary">50+</div>
            <div className="text-sm font-bold text-gray-600 uppercase">State Toppers</div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        
        {/* Filters */}
        <div className="flex justify-center mb-16">
          <Tabs defaultValue="All" onValueChange={setActiveExam} className="w-full max-w-3xl">
            <TabsList className="flex flex-wrap h-auto bg-white p-1 border border-gray-200 shadow-sm rounded-md justify-center gap-2">
              {exams.map(exam => (
                <TabsTrigger
                  key={exam}
                  value={exam}
                  className="px-6 py-3 font-bold data-[state=active]:bg-primary data-[state=active]:text-white rounded-sm transition-all"
                >
                  {exam}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Results Grid */}
        <div className="mb-24">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                <div key={i} className="h-80 bg-gray-100 border border-gray-200 animate-pulse rounded-lg"></div>
              ))}
            </div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredResults?.map((result, i) => (
                  <motion.div
                    key={result.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: i * 0.05 }}
                    className="group"
                  >
                    <Card className="h-full border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-visible rounded-lg">
                      {/* Decorative Medals based on rank */}
                      {(result.rank.includes("1 ") || result.rank === "AIR 1" || result.rank.includes("AIR 5")) && (
                        <div className="absolute -top-4 -right-4 bg-accent text-white p-3 rounded-full shadow-lg z-20">
                          <Medal className="h-6 w-6" />
                        </div>
                      )}

                      <CardContent className="p-6 flex flex-col items-center text-center pt-8">
                        <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-accent to-primary mb-6">
                          <img src={result.imageUrl} alt={result.name} className="w-full h-full object-cover rounded-full border-4 border-white" />
                        </div>
                        
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{result.name}</h3>
                        <Badge variant="secondary" className="mb-4 font-bold bg-secondary text-primary">
                          {result.exam} {result.year}
                        </Badge>
                        
                        <div className="w-full bg-gray-50 border border-gray-100 rounded-md py-3 mt-auto">
                          <div className="text-sm font-bold text-gray-500 mb-1 uppercase tracking-wider">Rank Achieved</div>
                          <div className="text-3xl font-black text-accent font-display tracking-tight">{result.rank}</div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>

        {/* Results Table Section */}
        <div className="mt-24 mb-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-display font-bold text-primary">Year-on-Year Growth</h2>
            <p className="text-gray-600 mt-2 font-medium">Consistent improvement in top selections</p>
          </div>

          <div className="border border-gray-200 rounded-lg shadow-sm overflow-hidden bg-white">
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow>
                  <TableHead className="font-bold text-gray-900">Year</TableHead>
                  <TableHead className="font-bold text-gray-900 text-center">JEE Adv (Top 1000)</TableHead>
                  <TableHead className="font-bold text-gray-900 text-center">JEE Main (99+ %ile)</TableHead>
                  <TableHead className="font-bold text-gray-900 text-center">NEET (650+ Score)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-bold">2024</TableCell>
                  <TableCell className="text-center font-medium">124</TableCell>
                  <TableCell className="text-center font-medium">456</TableCell>
                  <TableCell className="text-center font-medium text-accent font-bold">342</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-bold">2023</TableCell>
                  <TableCell className="text-center font-medium">108</TableCell>
                  <TableCell className="text-center font-medium">398</TableCell>
                  <TableCell className="text-center font-medium">289</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-bold">2022</TableCell>
                  <TableCell className="text-center font-medium">92</TableCell>
                  <TableCell className="text-center font-medium">345</TableCell>
                  <TableCell className="text-center font-medium">210</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>

      </div>
    </div>
  );
}
