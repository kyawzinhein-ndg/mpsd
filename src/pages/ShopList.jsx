import React, { useRef, useState } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Drawer, DrawerTrigger, DrawerContent } from '@/components/ui/drawer';
import ShopDetailsContent from '@/pages/ShopDetailsContent';

// Memoized list item for performance. This code is stable.
const ShopListItem = React.memo(({ shop, isLast }) => {
  const safeName = shop.name || 'No Name';
  const placeholderUrl = `https://placehold.co/80x80/e2e8f0/64748b.png?text=${encodeURIComponent(safeName.charAt(0))}`;
  const imageUrl = shop.logo && shop.logo.startsWith('/images/') ? shop.logo : placeholderUrl;

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <div className={`flex cursor-pointer items-center gap-4 p-3 transition-colors hover:bg-muted active:bg-muted/80 ${!isLast ? 'border-b' : ''}`}>
          <Avatar className="h-12 w-12">
            <AvatarImage src={imageUrl} alt={safeName} />
            <AvatarFallback>{safeName.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold text-card-foreground">{safeName}</p>
            <p className="text-sm text-muted-foreground">{shop.town || 'No Town'}</p>
          </div>
        </div>
      </DrawerTrigger>
      <DrawerContent>
        <ShopDetailsContent shop={shop} />
      </DrawerContent>
    </Drawer>
  );
});
ShopListItem.displayName = 'ShopListItem';

// Scrubber for clicking letters.
const AlphabetScrubber = ({ letters, onLetterClick, onDragStart, animateLetter }) => (
  <div
    className="fixed inset-y-1/2 right-0 z-10 flex flex-col items-center justify-center transform -translate-y-1/2 py-2"
    onMouseDown={onDragStart} // Added onMouseDown for dragging
  >
    {letters.map((letter) => (
      <button
        key={letter}
        onClick={() => onLetterClick(letter)}
        className={`px-1.5 text-xs font-bold text-primary transition-transform ${
          animateLetter === letter ? 'scale-150 transition-all' : 'scale-100'
        }`}
      >
        {letter}
      </button>
    ))}
  </div>
);

// Main component with the corrected layout.
export default function ShopList({ shops }) {
  const groupRefs = useRef({});
  const [animateLetter, setAnimateLetter] = useState(null); // State to track which letter is being clicked
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartPos, setDragStartPos] = useState(0);

  if (shops.length === 0) {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        <p>No contacts found.</p>
      </div>
    );
  }

  const groupedShops = shops.reduce((acc, shop) => {
    if (!shop.name) return acc;
    const firstLetter = shop.name[0].toUpperCase();
    if (!acc[firstLetter]) acc[firstLetter] = [];
    acc[firstLetter].push(shop);
    return acc;
  }, {});

  const sortedGroups = Object.keys(groupedShops).sort();

  const handleLetterClick = (letter) => {
    setAnimateLetter(letter);
    groupRefs.current[letter]?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => setAnimateLetter(null), 300); // Reset animation after 300ms
  };

  const handleDragStart = (event) => {
    setIsDragging(true);
    setDragStartPos(event.clientY); // Capture the start position of the drag
  };

  const handleDragMove = (event) => {
    if (!isDragging) return;

    const dragDistance = event.clientY - dragStartPos;

    // Scroll the contact list based on the drag distance
    const scrollContainer = document.querySelector('.scroll-area');
    scrollContainer.scrollBy(0, dragDistance);

    // Update the start position for the next move
    setDragStartPos(event.clientY);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  return (
    <div className="relative h-full w-full">
      <ScrollArea className="h-full overflow-hidden scroll-area" onMouseMove={handleDragMove} onMouseUp={handleDragEnd} onMouseLeave={handleDragEnd}>
        <div className="px-3 py-2 relative">
          {/* Render the shop items */}
          {sortedGroups.map((letter) => (
            <div key={letter} ref={(el) => (groupRefs.current[letter] = el)}>
              <h2 className="py-2 pl-3 text-lg font-bold text-foreground">{letter}</h2>
              <div className="overflow-hidden rounded-xl bg-card shadow-sm">
                {groupedShops[letter].map((shop, index) => (
                  <ShopListItem
                    key={`${shop.name}-${shop.phones[0]?.number}`}
                    shop={shop}
                    isLast={index === groupedShops[letter].length - 1}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Alphabet Scrubber */}
      <AlphabetScrubber letters={sortedGroups} onLetterClick={handleLetterClick} onDragStart={handleDragStart} animateLetter={animateLetter} />
    </div>
  );
}
