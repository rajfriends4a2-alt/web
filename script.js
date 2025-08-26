// Medicine Database
const medicineDatabase = {
    fever: {
        name: "Fever",
        medicines: [
            {
                name: "Paracetamol",
                uses: "Reduces fever and relieves pain",
                dosage: {
                    "Children (2-5 years)": "120-250mg every 4-6 hours",
                    "Children (6-12 years)": "250-500mg every 4-6 hours", 
                    "Adults (13+ years)": "500-1000mg every 4-6 hours",
                    "Maximum daily": "4000mg for adults, 75mg/kg for children"
                },
                image: "https://via.placeholder.com/100x100/ff6b6b/ffffff?text=💊"
            },
            {
                name: "Ibuprofen",
                uses: "Anti-inflammatory, fever reducer, pain reliever",
                dosage: {
                    "Children (6 months-2 years)": "50mg every 6-8 hours",
                    "Children (3-7 years)": "100mg every 6-8 hours",
                    "Children (8-12 years)": "200mg every 6-8 hours",
                    "Adults (13+ years)": "200-400mg every 4-6 hours",
                    "Maximum daily": "1200mg for adults"
                },
                image: "https://via.placeholder.com/100x100/4ecdc4/ffffff?text=💊"
            }
        ],
        homeRemedies: [
            "Drink plenty of fluids (water, herbal teas)",
            "Rest in a cool, comfortable environment",
            "Apply cool, damp washcloth to forehead",
            "Take lukewarm baths",
            "Eat light, easily digestible foods"
        ]
    },
    cold: {
        name: "Common Cold",
        medicines: [
            {
                name: "Cetirizine",
                uses: "Antihistamine for runny nose and sneezing",
                dosage: {
                    "Children (2-5 years)": "2.5mg once daily",
                    "Children (6-11 years)": "5mg once daily",
                    "Adults (12+ years)": "10mg once daily",
                    "Note": "Can be taken with or without food"
                },
                image: "https://via.placeholder.com/100x100/45b7d1/ffffff?text=💊"
            },
            {
                name: "Dextromethorphan Syrup",
                uses: "Cough suppressant for dry cough",
                dosage: {
                    "Children (4-6 years)": "2.5ml every 4 hours",
                    "Children (7-12 years)": "5ml every 4 hours",
                    "Adults (13+ years)": "10-15ml every 4 hours",
                    "Maximum daily": "6 doses per day"
                },
                image: "https://via.placeholder.com/100x100/f9ca24/ffffff?text=🍯"
            }
        ],
        homeRemedies: [
            "Drink warm liquids (tea, soup, warm water with honey)",
            "Gargle with salt water (1/2 tsp salt in warm water)",
            "Use a humidifier or breathe steam from hot shower",
            "Get plenty of rest and sleep",
            "Eat chicken soup for hydration and comfort"
        ]
    },
    headache: {
        name: "Headache",
        medicines: [
            {
                name: "Aspirin",
                uses: "Pain reliever and anti-inflammatory",
                dosage: {
                    "Children (12+ years)": "300-600mg every 4 hours",
                    "Adults": "300-900mg every 4 hours",
                    "Maximum daily": "4000mg",
                    "Warning": "Not for children under 12 due to Reye's syndrome risk"
                },
                image: "https://via.placeholder.com/100x100/6c5ce7/ffffff?text=💊"
            },
            {
                name: "Paracetamol",
                uses: "Pain reliever for mild to moderate headaches",
                dosage: {
                    "Children (2-5 years)": "120-250mg every 4-6 hours",
                    "Children (6-12 years)": "250-500mg every 4-6 hours",
                    "Adults (13+ years)": "500-1000mg every 4-6 hours",
                    "Maximum daily": "4000mg for adults"
                },
                image: "https://via.placeholder.com/100x100/ff6b6b/ffffff?text=💊"
            }
        ],
        homeRemedies: [
            "Apply cold or warm compress to head or neck",
            "Practice relaxation techniques and deep breathing",
            "Massage temples and neck gently",
            "Stay hydrated and avoid dehydration",
            "Rest in a quiet, dark room"
        ]
    },
    cough: {
        name: "Cough",
        medicines: [
            {
                name: "Honey-based Cough Syrup",
                uses: "Natural cough suppressant and throat soother",
                dosage: {
                    "Children (1-5 years)": "2.5ml 3-4 times daily",
                    "Children (6-12 years)": "5ml 3-4 times daily",
                    "Adults (13+ years)": "10-15ml 3-4 times daily",
                    "Note": "Not for infants under 1 year"
                },
                image: "https://via.placeholder.com/100x100/f39c12/ffffff?text=🍯"
            },
            {
                name: "Bromhexine",
                uses: "Expectorant to loosen mucus",
                dosage: {
                    "Children (2-5 years)": "2mg 3 times daily",
                    "Children (6-12 years)": "4mg 3 times daily",
                    "Adults (13+ years)": "8mg 3 times daily",
                    "Take with": "Plenty of water"
                },
                image: "https://via.placeholder.com/100x100/e17055/ffffff?text=💊"
            }
        ],
        homeRemedies: [
            "Drink warm water with honey and lemon",
            "Inhale steam from hot water with eucalyptus oil",
            "Gargle with warm salt water",
            "Stay hydrated with warm fluids",
            "Use a humidifier to add moisture to air"
        ]
    },
    stomach: {
        name: "Stomach Pain",
        medicines: [
            {
                name: "Antacid (Aluminum Hydroxide)",
                uses: "Neutralizes stomach acid, relieves heartburn",
                dosage: {
                    "Children (6-12 years)": "5ml after meals and bedtime",
                    "Adults (13+ years)": "10-15ml after meals and bedtime",
                    "Maximum daily": "8 doses",
                    "Take": "1-3 hours after meals"
                },
                image: "https://via.placeholder.com/100x100/2d3436/ffffff?text=💊"
            },
            {
                name: "Simethicone",
                uses: "Relieves gas and bloating",
                dosage: {
                    "Children (2-11 years)": "20mg 4 times daily",
                    "Adults (12+ years)": "40-80mg 4 times daily",
                    "Take": "After meals and at bedtime",
                    "Maximum daily": "500mg"
                },
                image: "https://via.placeholder.com/100x100/00b894/ffffff?text=💊"
            }
        ],
        homeRemedies: [
            "Drink ginger tea or chew fresh ginger",
            "Apply warm compress to stomach area",
            "Eat bland foods (rice, bananas, toast)",
            "Avoid spicy, fatty, or acidic foods",
            "Stay hydrated with clear fluids"
        ]
    },
    allergy: {
        name: "Allergies",
        medicines: [
            {
                name: "Loratadine",
                uses: "Non-drowsy antihistamine for allergic reactions",
                dosage: {
                    "Children (2-5 years)": "5mg once daily",
                    "Children (6+ years)": "10mg once daily",
                    "Adults": "10mg once daily",
                    "Note": "Can be taken with or without food"
                },
                image: "https://via.placeholder.com/100x100/fd79a8/ffffff?text=💊"
            },
            {
                name: "Hydrocortisone Cream",
                uses: "Topical anti-inflammatory for skin allergies",
                dosage: {
                    "All ages": "Apply thin layer 2-3 times daily",
                    "Duration": "Use for maximum 7 days",
                    "Application": "Clean area before applying",
                    "Avoid": "Eyes, mouth, and broken skin"
                },
                image: "https://via.placeholder.com/100x100/a29bfe/ffffff?text=🧴"
            }
        ],
        homeRemedies: [
            "Avoid known allergens and triggers",
            "Use cool compresses for itchy skin",
            "Take cool baths with oatmeal or baking soda",
            "Keep indoor air clean with air purifiers",
            "Wash hands and face after being outdoors"
        ]
    },
    infection: {
        name: "Infections",
        medicines: [
            {
                name: "Amoxicillin",
                uses: "Broad-spectrum antibiotic for bacterial infections",
                dosage: {
                    "Children (3 months+)": "20-40mg/kg/day divided into 3 doses",
                    "Adults": "250-500mg every 8 hours",
                    "Severe infections": "500-875mg every 12 hours",
                    "Duration": "Complete full course as prescribed (usually 7-10 days)"
                },
                image: "https://via.placeholder.com/100x100/e74c3c/ffffff?text=💊"
            },
            {
                name: "Azithromycin",
                uses: "Antibiotic for respiratory and skin infections",
                dosage: {
                    "Adults": "500mg on day 1, then 250mg daily for 4 days",
                    "Children": "10mg/kg on day 1, then 5mg/kg for 4 days",
                    "Take": "1 hour before or 2 hours after meals",
                    "Warning": "Complete full course even if feeling better"
                },
                image: "https://via.placeholder.com/100x100/3498db/ffffff?text=💊"
            },
            {
                name: "Cephalexin",
                uses: "Antibiotic for skin and soft tissue infections",
                dosage: {
                    "Adults": "250-500mg every 6 hours",
                    "Children": "25-50mg/kg/day divided into 4 doses",
                    "Maximum daily": "4000mg for adults",
                    "Take with": "Food to reduce stomach upset"
                },
                image: "https://via.placeholder.com/100x100/9b59b6/ffffff?text=💊"
            }
        ],
        homeRemedies: [
            "Get plenty of rest to help immune system fight infection",
            "Stay well hydrated with water and clear fluids",
            "Eat nutritious foods rich in vitamins and minerals",
            "Practice good hygiene - wash hands frequently",
            "Use warm salt water gargles for throat infections",
            "Apply warm compresses to infected areas (if appropriate)"
        ]
    },
    skin: {
        name: "Skin Problems",
        medicines: [
            {
                name: "Hydrocortisone Cream 1%",
                uses: "Topical steroid for eczema, dermatitis, and itchy skin",
                dosage: {
                    "Application": "Apply thin layer 2-3 times daily",
                    "Duration": "Use for maximum 7 days without doctor advice",
                    "Areas to avoid": "Face, groin, underarms (unless prescribed)",
                    "After application": "Wash hands unless treating hands"
                },
                image: "https://via.placeholder.com/100x100/27ae60/ffffff?text=🧴"
            },
            {
                name: "Clotrimazole Cream",
                uses: "Antifungal for athlete's foot, ringworm, and yeast infections",
                dosage: {
                    "Application": "Apply thin layer twice daily to affected area",
                    "Duration": "Continue for 2 weeks after symptoms clear",
                    "Clean area": "Wash and dry thoroughly before application",
                    "Typical course": "2-4 weeks depending on infection"
                },
                image: "https://via.placeholder.com/100x100/f39c12/ffffff?text=🧴"
            },
            {
                name: "Calamine Lotion",
                uses: "Soothing treatment for itchy skin, rashes, and insect bites",
                dosage: {
                    "Application": "Apply to affected area 3-4 times daily",
                    "Shake well": "Before each use",
                    "Let dry": "Allow to air dry on skin",
                    "Safe for": "All ages including children"
                },
                image: "https://via.placeholder.com/100x100/e67e22/ffffff?text=🧴"
            },
            {
                name: "Mupirocin Ointment",
                uses: "Topical antibiotic for bacterial skin infections",
                dosage: {
                    "Application": "Apply small amount 3 times daily",
                    "Duration": "Use for 5-10 days as prescribed",
                    "Cover": "May cover with bandage if needed",
                    "Prescription": "Usually requires doctor's prescription"
                },
                image: "https://via.placeholder.com/100x100/8e44ad/ffffff?text=🧴"
            }
        ],
        homeRemedies: [
            "Keep affected area clean and dry",
            "Use gentle, fragrance-free soaps and moisturizers",
            "Apply cool compresses to reduce itching and inflammation",
            "Avoid scratching to prevent secondary infections",
            "Wear loose, breathable cotton clothing",
            "Use oatmeal baths for soothing relief",
            "Apply aloe vera gel for minor burns and irritation",
            "Maintain good personal hygiene"
        ]
    },
    diabetes: {
        name: "Diabetes",
        medicines: [
            {
                name: "Metformin",
                uses: "Controls blood sugar levels in type 2 diabetes",
                dosage: {
                    "Adults (initial)": "500mg twice daily with meals",
                    "Adults (maintenance)": "500-1000mg twice daily",
                    "Maximum daily": "2000mg",
                    "Note": "Always take with food to reduce stomach upset"
                },
                image: "https://via.placeholder.com/100x100/3498db/ffffff?text=💊"
            },
            {
                name: "Insulin (Rapid-acting)",
                uses: "Controls blood sugar spikes after meals",
                dosage: {
                    "Dosing": "As prescribed by doctor - individualized",
                    "Timing": "15 minutes before meals",
                    "Storage": "Refrigerate unopened, room temp when in use",
                    "Warning": "Never adjust dose without medical supervision"
                },
                image: "https://via.placeholder.com/100x100/e74c3c/ffffff?text=💉"
            }
        ],
        homeRemedies: [
            "Follow a balanced, low-sugar diet",
            "Exercise regularly (30 minutes daily)",
            "Monitor blood sugar levels as recommended",
            "Stay hydrated with water",
            "Maintain healthy weight",
            "Get adequate sleep (7-8 hours)"
        ]
    },
    hypertension: {
        name: "High Blood Pressure",
        medicines: [
            {
                name: "Lisinopril (ACE Inhibitor)",
                uses: "Lowers blood pressure and protects heart",
                dosage: {
                    "Adults (initial)": "10mg once daily",
                    "Adults (maintenance)": "20-40mg once daily",
                    "Maximum daily": "80mg",
                    "Best time": "Same time each day, with or without food"
                },
                image: "https://via.placeholder.com/100x100/9b59b6/ffffff?text=💊"
            },
            {
                name: "Amlodipine",
                uses: "Calcium channel blocker for blood pressure control",
                dosage: {
                    "Adults (initial)": "5mg once daily",
                    "Adults (maintenance)": "5-10mg once daily",
                    "Maximum daily": "10mg",
                    "Note": "May cause ankle swelling"
                },
                image: "https://via.placeholder.com/100x100/f39c12/ffffff?text=💊"
            }
        ],
        homeRemedies: [
            "Reduce sodium intake (less than 2300mg daily)",
            "Exercise regularly - walking, swimming",
            "Maintain healthy weight",
            "Limit alcohol consumption",
            "Manage stress through relaxation techniques",
            "Quit smoking if applicable"
        ]
    },
    asthma: {
        name: "Asthma",
        medicines: [
            {
                name: "Albuterol Inhaler",
                uses: "Quick-relief bronchodilator for asthma attacks",
                dosage: {
                    "Adults and children 4+": "2 puffs every 4-6 hours as needed",
                    "Emergency use": "2 puffs, wait 1 minute, repeat if needed",
                    "Maximum daily": "8 puffs",
                    "Technique": "Shake well, exhale fully, inhale slowly and deeply"
                },
                image: "https://via.placeholder.com/100x100/1abc9c/ffffff?text=🫁"
            },
            {
                name: "Budesonide Inhaler",
                uses: "Daily controller medication to prevent asthma symptoms",
                dosage: {
                    "Adults": "1-2 puffs twice daily",
                    "Children 6-12 years": "1 puff twice daily",
                    "Important": "Rinse mouth after use",
                    "Note": "Takes 1-2 weeks to show full effect"
                },
                image: "https://via.placeholder.com/100x100/e67e22/ffffff?text=🫁"
            }
        ],
        homeRemedies: [
            "Identify and avoid asthma triggers",
            "Keep rescue inhaler always accessible",
            "Use air purifiers to reduce allergens",
            "Practice breathing exercises",
            "Maintain indoor humidity at 30-50%",
            "Get annual flu vaccinations"
        ]
    },
    arthritis: {
        name: "Arthritis",
        medicines: [
            {
                name: "Ibuprofen",
                uses: "NSAID for arthritis pain and inflammation",
                dosage: {
                    "Adults": "200-400mg every 4-6 hours",
                    "Maximum daily": "1200mg",
                    "With food": "Always take with food or milk",
                    "Duration": "Use lowest effective dose for shortest time"
                },
                image: "https://via.placeholder.com/100x100/34495e/ffffff?text=💊"
            },
            {
                name: "Topical Diclofenac Gel",
                uses: "Topical anti-inflammatory for joint pain",
                dosage: {
                    "Application": "Apply thin layer 3-4 times daily",
                    "Amount": "2-4 grams per application",
                    "Massage": "Gently rub into skin until absorbed",
                    "Wash hands": "After application unless treating hands"
                },
                image: "https://via.placeholder.com/100x100/27ae60/ffffff?text=🧴"
            }
        ],
        homeRemedies: [
            "Apply heat or cold therapy to affected joints",
            "Gentle exercise and stretching",
            "Maintain healthy weight to reduce joint stress",
            "Use ergonomic tools and supports",
            "Try turmeric and ginger supplements",
            "Get adequate rest and sleep"
        ]
    },
    migraine: {
        name: "Migraine",
        medicines: [
            {
                name: "Sumatriptan",
                uses: "Triptan medication for acute migraine treatment",
                dosage: {
                    "Adults": "25-100mg at onset of migraine",
                    "Maximum": "200mg in 24 hours",
                    "Repeat dose": "After 2 hours if needed",
                    "Warning": "Not for daily use or prevention"
                },
                image: "https://via.placeholder.com/100x100/8e44ad/ffffff?text=💊"
            },
            {
                name: "Rizatriptan",
                uses: "Fast-acting triptan for migraine relief",
                dosage: {
                    "Adults": "5-10mg at migraine onset",
                    "Maximum": "30mg in 24 hours",
                    "Onset": "Works within 30 minutes",
                    "Note": "Avoid if heart disease present"
                },
                image: "https://via.placeholder.com/100x100/c0392b/ffffff?text=💊"
            }
        ],
        homeRemedies: [
            "Rest in a quiet, dark room",
            "Apply cold compress to forehead",
            "Stay hydrated - drink plenty of water",
            "Identify and avoid trigger foods",
            "Maintain regular sleep schedule",
            "Practice stress management techniques"
        ]
    },
    insomnia: {
        name: "Insomnia",
        medicines: [
            {
                name: "Melatonin",
                uses: "Natural sleep hormone supplement",
                dosage: {
                    "Adults": "1-3mg 30 minutes before bedtime",
                    "Start low": "Begin with 0.5mg and increase if needed",
                    "Timing": "Take at same time each night",
                    "Duration": "Short-term use recommended"
                },
                image: "https://via.placeholder.com/100x100/2c3e50/ffffff?text=💊"
            },
            {
                name: "Diphenhydramine",
                uses: "Antihistamine with sedating effects",
                dosage: {
                    "Adults": "25-50mg 30 minutes before bed",
                    "Maximum": "50mg per night",
                    "Warning": "May cause next-day drowsiness",
                    "Not for": "Long-term use or elderly patients"
                },
                image: "https://via.placeholder.com/100x100/7f8c8d/ffffff?text=💊"
            }
        ],
        homeRemedies: [
            "Maintain consistent sleep schedule",
            "Create relaxing bedtime routine",
            "Avoid screens 1 hour before bed",
            "Keep bedroom cool, dark, and quiet",
            "Avoid caffeine after 2 PM",
            "Try chamomile tea or warm milk before bed"
        ]
    }
};

// Individual medicine database for direct searches
const individualMedicines = {
    paracetamol: {
        name: "Paracetamol",
        uses: "Fever reducer, pain reliever for headaches, muscle aches, arthritis, backaches, toothaches, colds, and fevers",
        conditions: ["Fever", "Headache", "Body aches", "Toothache"],
        dosage: {
            "Children (2-5 years)": "120-250mg every 4-6 hours",
            "Children (6-12 years)": "250-500mg every 4-6 hours",
            "Adults (13+ years)": "500-1000mg every 4-6 hours",
            "Maximum daily": "4000mg for adults, 75mg/kg for children"
        },
        image: "https://via.placeholder.com/100x100/ff6b6b/ffffff?text=💊",
        warnings: ["Do not exceed recommended dose", "Avoid alcohol while taking", "Consult doctor if symptoms persist"]
    },
    ibuprofen: {
        name: "Ibuprofen",
        uses: "Anti-inflammatory, fever reducer, pain reliever for headaches, dental pain, menstrual cramps, muscle aches",
        conditions: ["Fever", "Inflammation", "Headache", "Muscle pain", "Dental pain"],
        dosage: {
            "Children (6 months-2 years)": "50mg every 6-8 hours",
            "Children (3-7 years)": "100mg every 6-8 hours",
            "Children (8-12 years)": "200mg every 6-8 hours",
            "Adults (13+ years)": "200-400mg every 4-6 hours",
            "Maximum daily": "1200mg for adults"
        },
        image: "https://via.placeholder.com/100x100/4ecdc4/ffffff?text=💊",
        warnings: ["Take with food", "Avoid if allergic to NSAIDs", "Not for children under 6 months"]
    },
    aspirin: {
        name: "Aspirin",
        uses: "Pain reliever, fever reducer, anti-inflammatory, blood thinner for heart protection",
        conditions: ["Headache", "Fever", "Heart protection", "Inflammation"],
        dosage: {
            "Children (12+ years)": "300-600mg every 4 hours",
            "Adults": "300-900mg every 4 hours",
            "Heart protection": "75-100mg daily",
            "Maximum daily": "4000mg"
        },
        image: "https://via.placeholder.com/100x100/6c5ce7/ffffff?text=💊",
        warnings: ["Not for children under 12", "Risk of Reye's syndrome", "Avoid if allergic to salicylates"]
    },
    cetirizine: {
        name: "Cetirizine",
        uses: "Antihistamine for allergic rhinitis, hives, itching, runny nose, sneezing",
        conditions: ["Allergies", "Cold symptoms", "Hives", "Itching"],
        dosage: {
            "Children (2-5 years)": "2.5mg once daily",
            "Children (6-11 years)": "5mg once daily",
            "Adults (12+ years)": "10mg once daily"
        },
        image: "https://via.placeholder.com/100x100/45b7d1/ffffff?text=💊",
        warnings: ["May cause drowsiness", "Avoid alcohol", "Consult doctor if pregnant"]
    }
};

// DOM Elements
const searchInput = document.getElementById('search');
const medicineHealthSelect = document.getElementById('medicine-health');
const searchResults = document.getElementById('searchResults');
const resultsContent = document.getElementById('resultsContent');
const modal = document.getElementById('medicineModal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.querySelector('.close');


// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Add fade-in animation to elements
    const tips = document.querySelectorAll('.tip');
    tips.forEach((tip, index) => {
        setTimeout(() => {
            tip.classList.add('fade-in-up');
        }, index * 100);
    });
});

// Search functionality
searchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        performSearch();
    }
});

searchInput.addEventListener('input', function() {
    if (this.value.trim()) {
        performSearch();
    } else {
        searchResults.style.display = 'none';
    }
});


// Medicine health select
medicineHealthSelect.addEventListener('change', function() {
    const selectedIssue = this.value;
    if (selectedIssue && medicineDatabase[selectedIssue]) {
        showIssueDetails(selectedIssue);
    }
});

// Modal events
closeModal.addEventListener('click', function() {
    modal.style.display = 'none';
});

window.addEventListener('click', function(e) {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});


// Search functionality
function performSearch() {
    const query = searchInput.value.toLowerCase().trim();
    if (!query) {
        searchResults.style.display = 'none';
        return;
    }

    let results = [];
    
    // Search in medicine database
    for (const [key, issue] of Object.entries(medicineDatabase)) {
        if (issue.name.toLowerCase().includes(query) || key.includes(query)) {
            results.push({
                type: 'health_issue',
                data: issue,
                key: key
            });
        }
        
        // Search in medicines within each issue
        issue.medicines.forEach(medicine => {
            if (medicine.name.toLowerCase().includes(query)) {
                results.push({
                    type: 'medicine_in_issue',
                    data: medicine,
                    issue: issue.name,
                    issueKey: key
                });
            }
        });
    }
    
    // Search in individual medicines
    for (const [key, medicine] of Object.entries(individualMedicines)) {
        if (medicine.name.toLowerCase().includes(query) || key.includes(query)) {
            results.push({
                type: 'individual_medicine',
                data: medicine,
                key: key
            });
        }
    }
    
    displaySearchResults(results, query);
}

function displaySearchResults(results, query) {
    if (results.length === 0) {
        resultsContent.innerHTML = `
            <div class="result-item">
                <h4>No results found for "${query}"</h4>
                <p>Try searching for common health issues like fever, cold, headache, or medicine names like paracetamol, ibuprofen.</p>
            </div>
        `;
    } else {
        resultsContent.innerHTML = results.map(result => {
            if (result.type === 'health_issue') {
                return createHealthIssueResult(result.data, result.key);
            } else if (result.type === 'medicine_in_issue') {
                return createMedicineInIssueResult(result.data, result.issue);
            } else if (result.type === 'individual_medicine') {
                return createIndividualMedicineResult(result.data);
            }
        }).join('');
    }
    
    searchResults.style.display = 'block';
    searchResults.scrollIntoView({ behavior: 'smooth' });
}

function createHealthIssueResult(issue, key) {
    const medicinesList = issue.medicines.map(med => `
        <div style="margin-bottom: 1rem; padding: 1rem; background: #f8f9fa; border-radius: 8px;">
            <strong>${med.name}</strong> - ${med.uses}
        </div>
    `).join('');
    
    const remediesList = issue.homeRemedies.map(remedy => `<li>${remedy}</li>`).join('');
    
    return `
        <div class="result-item">
            <h4><i class="fas fa-heartbeat"></i> ${issue.name}</h4>
            <p>Recommended medicines and treatments:</p>
            ${medicinesList}
            <div class="home-remedies">
                <h5><i class="fas fa-leaf"></i> Home Remedies:</h5>
                <ul>${remediesList}</ul>
            </div>
            <button onclick="showIssueDetails('${key}')" style="background: #4ecdc4; color: white; border: none; padding: 0.5rem 1rem; border-radius: 5px; cursor: pointer; margin-top: 1rem;">
                View Detailed Information
            </button>
        </div>
    `;
}

function createMedicineInIssueResult(medicine, issueName) {
    const dosageInfo = Object.entries(medicine.dosage).map(([age, dose]) => 
        `<div class="age-group"><strong>${age}:</strong> ${dose}</div>`
    ).join('');
    
    return `
        <div class="result-item">
            <h4><i class="fas fa-pills"></i> ${medicine.name}</h4>
            <p><strong>Used for:</strong> ${issueName} - ${medicine.uses}</p>
            <div class="dosage-info">
                <h5>Dosage Information:</h5>
                ${dosageInfo}
            </div>
        </div>
    `;
}

function createIndividualMedicineResult(medicine) {
    const dosageInfo = Object.entries(medicine.dosage).map(([age, dose]) => 
        `<div class="age-group"><strong>${age}:</strong> ${dose}</div>`
    ).join('');
    
    const conditionsList = medicine.conditions.join(', ');
    const warningsList = medicine.warnings.map(warning => `<li>${warning}</li>`).join('');
    
    return `
        <div class="result-item">
            <h4><i class="fas fa-pills"></i> ${medicine.name}</h4>
            <p><strong>Uses:</strong> ${medicine.uses}</p>
            <p><strong>Commonly used for:</strong> ${conditionsList}</p>
            <div class="dosage-info">
                <h5>Dosage Information:</h5>
                ${dosageInfo}
            </div>
            <div style="background: rgba(255, 193, 7, 0.1); border-left: 4px solid #ffc107; padding: 1rem; margin-top: 1rem; border-radius: 5px;">
                <h5 style="color: #ffc107; margin-bottom: 0.5rem;"><i class="fas fa-exclamation-triangle"></i> Important Warnings:</h5>
                <ul>${warningsList}</ul>
            </div>
        </div>
    `;
}

function showIssueDetails(issueKey) {
    const issue = medicineDatabase[issueKey];
    if (!issue) return;
    
    const medicinesHtml = issue.medicines.map(medicine => {
        const dosageInfo = Object.entries(medicine.dosage).map(([age, dose]) => 
            `<div class="age-group"><strong>${age}:</strong> ${dose}</div>`
        ).join('');
        
        return `
            <div style="background: #f8f9fa; border-radius: 10px; padding: 1.5rem; margin-bottom: 1rem;">
                <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
                    <img src="${medicine.image}" alt="${medicine.name}" style="width: 60px; height: 60px; border-radius: 50%;">
                    <div>
                        <h4 style="margin: 0; color: #333;">${medicine.name}</h4>
                        <p style="margin: 0.5rem 0; color: #666;">${medicine.uses}</p>
                    </div>
                </div>
                <div class="dosage-info">
                    <h5>Dosage Information:</h5>
                    ${dosageInfo}
                </div>
            </div>
        `;
    }).join('');
    
    const remediesHtml = issue.homeRemedies.map(remedy => `<li>${remedy}</li>`).join('');
    
    modalContent.innerHTML = `
        <h2 style="color: #333; margin-bottom: 1rem;">
            <i class="fas fa-heartbeat" style="color: #4ecdc4; margin-right: 0.5rem;"></i>
            ${issue.name} - Treatment Guide
        </h2>
        
        <div style="margin-bottom: 2rem;">
            <h3 style="color: #333; margin-bottom: 1rem;">
                <i class="fas fa-pills" style="color: #4ecdc4; margin-right: 0.5rem;"></i>
                Recommended Medicines
            </h3>
            ${medicinesHtml}
        </div>
        
        <div class="home-remedies">
            <h3 style="color: #f39c12; margin-bottom: 1rem;">
                <i class="fas fa-leaf" style="margin-right: 0.5rem;"></i>
                Home Remedies
            </h3>
            <ul style="padding-left: 1rem;">${remediesHtml}</ul>
        </div>
        
        <div style="background: rgba(255, 193, 7, 0.1); border-left: 4px solid #ffc107; padding: 1rem; margin-top: 2rem; border-radius: 5px;">
            <p style="margin: 0; color: #333;">
                <strong><i class="fas fa-exclamation-triangle" style="color: #ffc107; margin-right: 0.5rem;"></i>
                Important:</strong> This information is for educational purposes only. Always consult with a healthcare professional before starting any medication, especially for children or if you have existing health conditions.
            </p>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Add some interactive effects
document.addEventListener('mousemove', function(e) {
    const floatingIcons = document.querySelectorAll('.floating-icon');
    floatingIcons.forEach((icon, index) => {
        const speed = (index + 1) * 0.0001;
        const x = (window.innerWidth - e.pageX * speed) / 100;
        const y = (window.innerHeight - e.pageY * speed) / 100;
        
        icon.style.transform += ` translate(${x}px, ${y}px)`;
    });
});

// Add pulse effect to search button
searchBtn.addEventListener('mouseenter', function() {
    this.classList.add('pulse');
});

searchBtn.addEventListener('mouseleave', function() {
    this.classList.remove('pulse');
});

// Initialize the app
window.addEventListener('load', function() {
    // Add welcome animation
    const container = document.querySelector('.container');
    if (container) {
        container.classList.add('fade-in-up');
    }
    
    
    // Add slide-in animation to tips
    setTimeout(() => {
        const tips = document.querySelectorAll('.tip');
        tips.forEach((tip, index) => {
            setTimeout(() => {
                tip.classList.add('slide-in');
            }, index * 150);
        });
    }, 500);
});
