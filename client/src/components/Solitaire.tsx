import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

type Suit = 'hearts' | 'diamonds' | 'clubs' | 'spades';
type Card = {
  suit: Suit;
  value: number; // 1-13 (Ace-King)
  faceUp: boolean;
};

type Pile = Card[];

const createDeck = (): Card[] => {
  const suits: Suit[] = ['hearts', 'diamonds', 'clubs', 'spades'];
  const deck: Card[] = [];
  
  for (const suit of suits) {
    for (let value = 1; value <= 13; value++) {
      deck.push({ suit, value, faceUp: false });
    }
  }
  
  // Shuffle deck
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  
  return deck;
};

const initializeGame = () => {
  const deck = createDeck();
  const tableau: Pile[] = [[], [], [], [], [], [], []];
  
  // Deal cards to tableau
  for (let i = 0; i < 7; i++) {
    for (let j = i; j < 7; j++) {
      const card = deck.pop()!;
      if (i === j) card.faceUp = true;
      tableau[j].push(card);
    }
  }
  
  return { deck, tableau };
};

const getCardDisplay = (card: Card) => {
  const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  const suits = { hearts: '♥', diamonds: '♦', clubs: '♣', spades: '♠' };
  return `${values[card.value - 1]}${suits[card.suit]}`;
};

const getCardColor = (suit: Suit) => {
  return suit === 'hearts' || suit === 'diamonds' ? 'text-red-600' : 'text-black';
};

const canPlaceOnTableau = (card: Card, targetCard: Card | undefined) => {
  if (!targetCard) return card.value === 13; // Only Kings on empty piles
  const isOppositeColor = 
    (card.suit === 'hearts' || card.suit === 'diamonds') !== 
    (targetCard.suit === 'hearts' || targetCard.suit === 'diamonds');
  return isOppositeColor && card.value === targetCard.value - 1;
};

const canPlaceOnFoundation = (card: Card, foundation: Pile) => {
  if (foundation.length === 0) return card.value === 1; // Only Aces on empty foundation
  const topCard = foundation[foundation.length - 1];
  return card.suit === topCard.suit && card.value === topCard.value + 1;
};

export default function Solitaire() {
  const [stock, setStock] = useState<Card[]>([]);
  const [waste, setWaste] = useState<Card[]>([]);
  const [tableau, setTableau] = useState<Pile[]>([[], [], [], [], [], [], []]);
  const [foundations, setFoundations] = useState<Pile[]>([[], [], [], []]);
  const [selectedCards, setSelectedCards] = useState<{ cards: Card[], from: string, index: number } | null>(null);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    newGame();
  }, []);

  const newGame = () => {
    const { deck, tableau: newTableau } = initializeGame();
    setStock(deck);
    setWaste([]);
    setTableau(newTableau);
    setFoundations([[], [], [], []]);
    setSelectedCards(null);
    setMoves(0);
  };

  const drawCard = () => {
    if (stock.length === 0) {
      // Reset stock from waste
      setStock([...waste].reverse().map(c => ({ ...c, faceUp: false })));
      setWaste([]);
    } else {
      const card = stock[stock.length - 1];
      setStock(stock.slice(0, -1));
      setWaste([...waste, { ...card, faceUp: true }]);
    }
    setMoves(moves + 1);
  };

  const selectTableauCards = (pileIndex: number, cardIndex: number) => {
    const pile = tableau[pileIndex];
    if (!pile[cardIndex].faceUp) return;
    
    const cards = pile.slice(cardIndex);
    setSelectedCards({ cards, from: `tableau-${pileIndex}`, index: cardIndex });
  };

  const selectWasteCard = () => {
    if (waste.length === 0) return;
    const card = waste[waste.length - 1];
    setSelectedCards({ cards: [card], from: 'waste', index: 0 });
  };

  const placeOnTableau = (targetPile: number) => {
    if (!selectedCards) return;
    
    const targetTop = tableau[targetPile][tableau[targetPile].length - 1];
    const cardToPlace = selectedCards.cards[0];
    
    if (!canPlaceOnTableau(cardToPlace, targetTop)) return;
    
    // Move cards
    const newTableau = [...tableau];
    
    if (selectedCards.from.startsWith('tableau-')) {
      const fromPile = parseInt(selectedCards.from.split('-')[1]);
      newTableau[fromPile] = newTableau[fromPile].slice(0, selectedCards.index);
      if (newTableau[fromPile].length > 0) {
        newTableau[fromPile][newTableau[fromPile].length - 1].faceUp = true;
      }
    } else if (selectedCards.from === 'waste') {
      setWaste(waste.slice(0, -1));
    }
    
    newTableau[targetPile] = [...newTableau[targetPile], ...selectedCards.cards];
    setTableau(newTableau);
    setSelectedCards(null);
    setMoves(moves + 1);
  };

  const placeOnFoundation = (foundationIndex: number) => {
    if (!selectedCards || selectedCards.cards.length !== 1) return;
    
    const card = selectedCards.cards[0];
    const foundation = foundations[foundationIndex];
    
    if (!canPlaceOnFoundation(card, foundation)) return;
    
    // Move card
    const newFoundations = [...foundations];
    newFoundations[foundationIndex] = [...foundation, card];
    
    if (selectedCards.from.startsWith('tableau-')) {
      const fromPile = parseInt(selectedCards.from.split('-')[1]);
      const newTableau = [...tableau];
      newTableau[fromPile] = newTableau[fromPile].slice(0, -1);
      if (newTableau[fromPile].length > 0) {
        newTableau[fromPile][newTableau[fromPile].length - 1].faceUp = true;
      }
      setTableau(newTableau);
    } else if (selectedCards.from === 'waste') {
      setWaste(waste.slice(0, -1));
    }
    
    setFoundations(newFoundations);
    setSelectedCards(null);
    setMoves(moves + 1);
  };

  const checkWin = () => {
    return foundations.every(f => f.length === 13);
  };

  useEffect(() => {
    if (checkWin()) {
      setTimeout(() => alert('Congratulations! You won!'), 100);
    }
  }, [foundations]);

  return (
    <div className="h-full bg-[#007B3A] p-4 overflow-auto">
      <div className="mb-4 flex justify-between items-center">
        <Button onClick={newGame} variant="outline" className="bg-white" data-testid="button-new-game">
          New Game
        </Button>
        <span className="text-white font-bold">Moves: {moves}</span>
      </div>

      {/* Stock and Waste */}
      <div className="flex gap-4 mb-6">
        <div
          className="w-20 h-28 border-2 border-dashed border-white/30 rounded flex items-center justify-center cursor-pointer"
          onClick={drawCard}
          data-testid="stock-pile"
        >
          {stock.length > 0 ? (
            <div className="w-full h-full bg-blue-800 border-2 border-white rounded flex items-center justify-center">
              <span className="text-white text-2xl">🂠</span>
            </div>
          ) : (
            <span className="text-white/50">↻</span>
          )}
        </div>
        
        <div
          className="w-20 h-28 border-2 border-dashed border-white/30 rounded relative"
          onClick={selectWasteCard}
          data-testid="waste-pile"
        >
          {waste.length > 0 && (
            <div className={`absolute inset-0 bg-white border-2 border-gray-800 rounded p-1 cursor-pointer ${selectedCards?.from === 'waste' ? 'ring-4 ring-yellow-400' : ''}`}>
              <div className="text-center">
                <span className={`text-xl font-bold ${getCardColor(waste[waste.length - 1].suit)}`}>
                  {getCardDisplay(waste[waste.length - 1])}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Foundations */}
        <div className="flex gap-2 ml-auto">
          {foundations.map((foundation, index) => (
            <div
              key={index}
              className="w-20 h-28 border-2 border-dashed border-white/30 rounded relative cursor-pointer"
              onClick={() => placeOnFoundation(index)}
              data-testid={`foundation-${index}`}
            >
              {foundation.length > 0 && (
                <div className="absolute inset-0 bg-white border-2 border-gray-800 rounded p-1">
                  <div className="text-center">
                    <span className={`text-xl font-bold ${getCardColor(foundation[foundation.length - 1].suit)}`}>
                      {getCardDisplay(foundation[foundation.length - 1])}
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Tableau */}
      <div className="flex gap-2">
        {tableau.map((pile, pileIndex) => (
          <div
            key={pileIndex}
            className="flex-1 min-h-[200px] border-2 border-dashed border-white/30 rounded p-1 relative"
            onClick={() => pile.length === 0 && selectedCards && placeOnTableau(pileIndex)}
            data-testid={`tableau-${pileIndex}`}
          >
            {pile.map((card, cardIndex) => (
              <div
                key={cardIndex}
                className={`absolute w-full left-0 cursor-pointer ${selectedCards?.from === `tableau-${pileIndex}` && cardIndex >= selectedCards.index ? 'ring-2 ring-yellow-400' : ''}`}
                style={{ top: `${cardIndex * 24}px` }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (card.faceUp && cardIndex === pile.length - 1 && selectedCards) {
                    placeOnTableau(pileIndex);
                  } else if (card.faceUp) {
                    selectTableauCards(pileIndex, cardIndex);
                  }
                }}
                data-testid={`card-${pileIndex}-${cardIndex}`}
              >
                {card.faceUp ? (
                  <div className="bg-white border-2 border-gray-800 rounded h-28 flex items-center justify-center">
                    <span className={`text-2xl font-bold ${getCardColor(card.suit)}`}>
                      {getCardDisplay(card)}
                    </span>
                  </div>
                ) : (
                  <div className="bg-blue-800 border-2 border-white rounded h-28 flex items-center justify-center">
                    <span className="text-white text-2xl">🂠</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
